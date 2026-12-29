"""Audio de los videos «pieza por pieza»: voz (Edge TTS gratis, o la voz de Nandez alineada con Whisper),
línea de tiempo por bloque (timeline.json con los tiempos de cada palabra marcada {clave}), música y sonidos.

Uso:
  python3 fabrica/audio.py <video>                  # voz provisional (Jorge, es-MX)
  python3 fabrica/audio.py <video> --voz voz.mp4    # voz grabada (Nandez): se alinea con Whisper
"""
import asyncio, importlib, json, os, re, subprocess, sys, unicodedata
import numpy as np

SR = 48000
VOZ = ("es-MX-JorgeNeural", "+6%", "-2Hz")
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WHISPER = "/tmp/claude-0/s/426416389279/scratchpad/models/sherpa-onnx-whisper-small"


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9ñ]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))


def tokens(texto):
    """[(palabra limpia, clave o None)] en orden."""
    out = []
    for tok in texto.split():
        m = re.search(r"\{(\w+)\}", tok)
        out.append((re.sub(r"\{\w+\}", "", tok), m.group(1) if m else None))
    return out


def limpio(texto):
    return " ".join(w for w, _ in tokens(texto))


def para_voz(texto, dicho):
    out = []
    for w, _ in tokens(texto):
        core = w.strip("¿?¡!.,:;…")
        out.append(w.replace(core, dicho[core]) if core in dicho else w)
    return " ".join(out)


def rd(path):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"])
    return np.frombuffer(raw, np.float32).copy()


def emparejar(toks, palabras):
    """toks: [(palabra, clave)], palabras: [(texto, t0, t1)] -> {clave: t0}. Empareja por texto en orden."""
    cues, j = {}, 0
    for i, (w, k) in enumerate(toks):
        nw = norm(w)
        if not nw:
            continue
        hit = None
        for jj in range(j, min(j + 6, len(palabras))):
            pw = norm(palabras[jj][0])
            if pw and (pw == nw or pw.startswith(nw[:4]) or nw.startswith(pw[:4])):
                hit = jj
                break
        if hit is not None:
            j = hit + 1
            if k:
                cues[k] = palabras[hit][1]
        elif k:  # estimación proporcional
            cues[k] = palabras[min(j, len(palabras) - 1)][1] if palabras else 0.0
    return cues


def tiempos(toks, palabras, off=0.0):
    """Tiempo de CADA palabra del texto (para subtítulos palabra por palabra): [[palabra, t0, t1]].
    Las que no empatan se interpolan entre sus vecinas."""
    res, j = [], 0
    for w, _ in toks:
        nw, hit = norm(w), None
        if nw:
            for jj in range(j, min(j + 6, len(palabras))):
                pw = norm(palabras[jj][0])
                if pw and (pw == nw or pw.startswith(nw[:4]) or nw.startswith(pw[:4])):
                    hit = jj; break
        if hit is not None:
            j = hit + 1; res.append([w, palabras[hit][1] + off, palabras[hit][2] + off])
        else:
            res.append([w, None, None])
    n = len(res)
    for i in range(n):
        if res[i][1] is None:
            a = next((res[k][2] for k in range(i - 1, -1, -1) if res[k][1] is not None), None)
            b = next((res[k][1] for k in range(i + 1, n) if res[k][1] is not None), None)
            a = a if a is not None else (b - 0.3 if b is not None else off)
            b = b if b is not None else a + 0.3
            res[i][1], res[i][2] = a, max(a + 0.05, b)
    return [[w, round(t0, 3), round(t1, 3)] for w, t0, t1 in res]


async def tts(texto, dst_mp3, voz=VOZ):
    import edge_tts
    c = edge_tts.Communicate(texto, voz[0], rate=voz[1], pitch=voz[2], boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY"))
    audio, pal = bytearray(), []
    async for ch in c.stream():
        if ch["type"] == "audio":
            audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            pal.append((ch["text"], ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7))
    open(dst_mp3, "wb").write(audio)
    return pal


def voz_provisional(M, b):
    os.makedirs(f"{b}/voz", exist_ok=True)
    bloques, t = [], 0.35
    voz = getattr(M, 'VOZ', VOZ); pausa = getattr(M, 'PAUSA', 0.42)
    for i, (esc, tit, col, txt) in enumerate(M.BEATS):
        mp3, js = f"{b}/voz/{i:02d}.mp3", f"{b}/voz/{i:02d}.json"
        if not (os.path.exists(mp3) and os.path.exists(js) and json.load(open(js))["txt"] == txt and json.load(open(js)).get("voz", list(VOZ)) == list(voz)):
            pal = asyncio.run(tts(para_voz(txt, M.DICHO), mp3, voz))
            json.dump(dict(txt=txt, pal=pal, voz=list(voz)), open(js, "w"), ensure_ascii=False)
        pal = json.load(open(js))["pal"]
        x = rd(mp3)
        # recorta silencio inicial/final
        nz = np.nonzero(np.abs(x) > 0.01)[0]
        a0, a1 = (nz[0] / SR, nz[-1] / SR) if len(nz) else (0, len(x) / SR)
        d = a1 - a0
        cues = {k: round(t + v - a0, 3) for k, v in emparejar(tokens(txt), pal).items()}
        # la voz dice los números con letra (DICHO); se empareja contra el texto dicho y se muestra el escrito
        dt = tokens(para_voz(txt, M.DICHO)) if len(para_voz(txt, M.DICHO).split()) == len(txt.split()) else tokens(txt)
        ws = tiempos(dt, pal, t - a0)
        ws = [[w, a, b] for (w, _), (_, a, b) in zip(tokens(txt), ws)]
        bloques.append(dict(i=i, wav=mp3, a0=a0, t0=t, d=d, cues=cues, words=ws))
        t += d + (pausa if i < len(M.BEATS) - 1 else 0.9)
    return bloques, t


def whisper_palabras(wav16):
    import sherpa_onnx
    d = WHISPER
    rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{d}/small-encoder.int8.onnx", decoder=f"{d}/small-decoder.int8.onnx",
                                                     tokens=f"{d}/small-tokens.txt", language="es", task="transcribe", enable_timestamps=True)
    x = rd(wav16)
    x16 = subprocess.check_output(["ffmpeg", "-v", "error", "-i", wav16, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"])
    x16 = np.frombuffer(x16, np.float32)
    pal, paso = [], 25.0
    for s in np.arange(0, len(x16) / 16000, paso):
        seg = x16[int(s * 16000): int((s + paso + 1.0) * 16000)]
        st = rec.create_stream(); st.accept_waveform(16000, seg); rec.decode_stream(st)
        r = st.result
        # juntar tokens en palabras
        cur, t0 = "", None
        for tok, ts in zip(r.tokens, r.timestamps):
            if tok.startswith(" ") and cur:
                if s + t0 < s + paso: pal.append((cur.strip(), s + t0, s + ts))
                cur, t0 = "", None
            if t0 is None: t0 = ts
            cur += tok
        if cur and t0 is not None and t0 < paso: pal.append((cur.strip(), s + t0, s + t0 + 0.3))
    # quitar duplicados por solapamiento entre ventanas
    pal.sort(key=lambda p: p[1]); out = []
    for p in pal:
        if not out or p[1] > out[-1][1] + 0.05: out.append(p)
    return out


def voz_externa(M, b, src):
    os.makedirs(f"{b}/voz", exist_ok=True)
    wav = f"{b}/voz/externa.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vn", "-ac", "1", "-ar", str(SR),
                    "-af", "highpass=f=70,loudnorm=I=-15:TP=-1.5", wav], check=True)
    pal = whisper_palabras(wav)
    toks_all, owner = [], []
    for i, (_, _, _, txt) in enumerate(M.BEATS):
        for w, k in tokens(txt):
            toks_all.append((w, f"{i}:{k}" if k else None)); owner.append(i)
    # inicio de cada bloque = primera palabra de ese bloque
    marc = [(w, f"{owner[n]}:__ini" if n == 0 or owner[n] != owner[n - 1] else k) for n, (w, k) in enumerate(toks_all)]
    # conservar también las claves reales: segunda pasada
    ini = emparejar(marc, pal)
    cues = emparejar(toks_all, pal)
    total = len(rd(wav)) / SR
    bloques = []
    for i in range(len(M.BEATS)):
        t0 = ini.get(f"{i}:__ini", bloques[-1]["t0"] + 2 if bloques else 0.2) - 0.08
        c = {k.split(":", 1)[1]: v for k, v in cues.items() if k.startswith(f"{i}:")}
        bloques.append(dict(i=i, wav=None, t0=max(0, t0), cues=c))
    ws_all = tiempos([(w, None) for w, _ in toks_all], pal)
    for bl in bloques:
        bl["words"] = [ws_all[n] for n in range(len(ws_all)) if owner[n] == bl["i"]]
    for i, bl in enumerate(bloques):
        bl["d"] = (bloques[i + 1]["t0"] if i + 1 < len(bloques) else total) - bl["t0"]
    return bloques, total + 0.6, wav


# ------------------------------------------------------------------ música y sonidos
def marimba(f, d=0.5, v=0.12):
    t = np.arange(int(d * SR)) / SR
    return v * (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 4.0 * t) * np.exp(-t * 30)) * np.exp(-t * 7)


def nota(f, d, v, inst):
    t = np.arange(int(d * SR)) / SR
    if inst == "chip":   # onda cuadrada de videojuego
        return v * 0.5 * np.sign(np.sin(2 * np.pi * f * t)) * np.exp(-t * 5) * (t < d * 0.9)
    if inst == "synth":  # diente de sierra suave
        x = 2 * ((f * t) % 1) - 1
        return v * 0.6 * x * np.minimum(1, t * 40) * np.exp(-t * 3)
    if inst == "pad":    # colchón lento
        return v * 0.8 * (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2.003 * t)) * np.minimum(1, t * 4) * np.exp(-t * 1.2)
    if inst == "pluck":  # cuerda pulsada
        return v * (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 12)) * np.exp(-t * 9)
    if inst == "piano":
        return v * (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 4) + 0.15 * np.sin(2 * np.pi * f * 3 * t) * np.exp(-t * 8)) * np.exp(-t * 2.5)
    return marimba(f, d, v)


def musica(total, seed=0, inst="marimba", ritmo=False):
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    bpm = {"chip": 120, "synth": 100, "pad": 84, "pluck": 108, "piano": 80}.get(inst, 104)
    if ritmo: bpm = max(bpm, 112)
    beat = 60 / bpm
    out = np.zeros(int((total + 3) * SR))
    prog = {"synth": [(57, 60, 64), (53, 57, 60), (60, 64, 67), (55, 59, 62)], "pad": [(57, 60, 64), (53, 57, 60), (60, 64, 67), (55, 59, 62)],
            "piano": [(60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62)]}.get(inst, [(60, 64, 67), (57, 60, 64), (65, 69, 72), (67, 71, 74)])
    vol = {"chip": 0.03, "synth": 0.04, "pad": 0.05, "piano": 0.06}.get(inst, 0.05)
    r = np.random.default_rng(seed)
    melo = [0, 2, 1, 2, 0, 1, 2, 1]
    n = 0; t = 0.0
    def put(x, tt):
        a = int(tt * SR); out[a:a + len(x)] += x[:len(out) - a]
    while t < total + 1:
        ch = prog[(n // 8) % 4]
        if inst == "pad":
            if n % 8 == 0:
                for m in ch: put(nota(hz(m), beat * 4.5, vol, "pad"), t)
                put(nota(hz(ch[0] - 12), beat * 4.5, vol * 1.2, "pad"), t)
            if n % 2 == 0 and r.random() < 0.6: put(nota(hz(ch[melo[n % 8]] + 12), 0.6, vol * 0.5, "piano"), t)
        else:
            if n % 2 == 0: put(nota(hz(ch[melo[n % 8]] + 12), 0.45, vol, inst), t)
            if n % 4 == 0: put(nota(hz(ch[0] - 12), 0.8, vol * 1.4, "pluck" if inst == "chip" else inst), t)
            if n % 2 == 1 and r.random() < 0.5: put(nota(hz(ch[2] + 12), 0.3, vol * 0.5, inst), t)
            if inst == "synth" and n % 8 == 0:
                for m in ch: put(nota(hz(m), beat * 4, vol * 0.5, "pad"), t)
        if inst not in ("pad", "piano"):
            hh = r.normal(0, 1, int(0.04 * SR)) * np.exp(-np.arange(int(0.04 * SR)) / SR * 120) * (0.014 if inst == "chip" else 0.01)
            put(hh, t)
        if ritmo:   # pulso: bombo, hi-hat y palmada suave para que se sienta con energía
            if n % 2 == 0: put(bombo(), t)
            hh = r.normal(0, 1, int(0.03 * SR)) * np.exp(-np.arange(int(0.03 * SR)) / SR * 160) * 0.012; put(hh, t + beat / 4)
            if n % 4 == 2: put(palma(), t)
        t += beat / 2; n += 1
    return out[:int(total * SR)]


def bombo():
    t = np.arange(int(0.3 * SR)) / SR
    return 0.16 * np.sin(2 * np.pi * np.cumsum(45 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 11)


def palma():
    t = np.arange(int(0.15 * SR)) / SR
    return 0.035 * np.random.default_rng(9).normal(0, 1, len(t)) * np.exp(-t * 35)


def sfx(tipo):
    t = np.arange(int(0.35 * SR)) / SR
    if tipo == "blip":  # título en estilo videojuego
        f = np.where(t < 0.06, 660, 990)
        return 0.1 * np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t * 14) * (t < 0.16)
    if tipo == "pop":  # título
        f = 520 * np.exp(-t * 6) + 300
        return 0.18 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 18)
    if tipo == "mal":  # problema
        return 0.12 * np.sign(np.sin(2 * np.pi * 110 * t)) * np.exp(-t * 6) * (t < 0.3)
    if tipo == "clac":  # pieza que encaja
        n = np.random.default_rng(3).normal(0, 1, len(t))
        return 0.16 * n * np.exp(-t * 60) + 0.1 * np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 40)
    return np.zeros(1)


def mezclar(bloques, total, M, dst, voz_wav=None):
    n = int(total * SR)
    voz = np.zeros(n + SR)
    if voz_wav:
        x = rd(voz_wav); voz[:len(x)] += x[:len(voz)]
    else:
        for bl in bloques:
            x = rd(bl["wav"])[int(bl["a0"] * SR):]
            x = x[:int((bl["d"] + 0.05) * SR)]
            x = x / (np.abs(x).max() + 1e-9) * 0.85
            a = int(bl["t0"] * SR); voz[a:a + len(x)] += x[:len(voz) - a]
    voz = voz[:n]
    mus = musica(total, inst=getattr(M, 'MUSICA', 'marimba'), ritmo=getattr(M, 'RITMO', False))
    env = np.convolve((np.abs(voz) > 0.02).astype(float), np.ones(SR // 4) / (SR // 4), "same")
    mus *= 1 - 0.45 * np.clip(env * 3, 0, 1)
    fx = np.zeros(n + SR)
    for bl, (esc, tit, col, txt) in zip(bloques, M.BEATS):
        ta = bl["cues"].get("t", bl["t0"] + 0.1)
        x = sfx("mal" if col == "r" else ("blip" if getattr(M, 'MUSICA', '') == "chip" else "pop"))
        a = int(ta * SR); fx[a:a + len(x)] += x[:len(fx) - a]
    mix = voz + mus + fx[:n]
    mix /= max(1, np.abs(mix).max() / 0.95)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ar", str(SR), dst], stdin=subprocess.PIPE)
    p.communicate(mix.astype(np.float32).tobytes())


def main():
    nombre = sys.argv[1]
    sys.path.insert(0, RAIZ); os.chdir(RAIZ)
    M = importlib.import_module(f"fabrica.{nombre}")
    b = f"build/fab_{nombre}"; os.makedirs(b, exist_ok=True)
    voz_wav = None
    if "--voz" in sys.argv:
        bloques, total, voz_wav = voz_externa(M, b, sys.argv[sys.argv.index("--voz") + 1])
    else:
        bloques, total = voz_provisional(M, b)
    beats = []
    for bl, (esc, tit, col, txt) in zip(bloques, M.BEATS):
        t0 = bl["t0"] - (0.12 if bl["i"] else bl["t0"])
        beats.append(dict(scene=esc, title=tit, color=col, start=round(t0, 3), titleAt=round(bl["cues"].get("t", bl["t0"] + 0.1), 3),
                          cues={k: round(v, 3) for k, v in bl["cues"].items()}, text=limpio(txt), words=bl.get("words", [])))
    for i in range(len(beats)):
        beats[i]["end"] = beats[i + 1]["start"] if i + 1 < len(beats) else round(total, 3)
    json.dump(dict(total=round(total, 3), beats=beats), open(f"{b}/timeline.json", "w"), ensure_ascii=False, indent=1)
    mezclar(bloques, total, M, f"{b}/audio.wav", voz_wav)
    for be in beats:
        print(f"{be['start']:6.2f}-{be['end']:6.2f} {be['scene']:12s} {be['title']:18s} {sorted(be['cues'])}")
    print(f"TOTAL {total:.1f}s")


if __name__ == "__main__":
    main()
