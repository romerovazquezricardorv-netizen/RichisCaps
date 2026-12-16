"""Arma el capítulo: clips de IA (novela/clips/<cap>/tNN.mp4) + voces + música de telenovela + subtítulos.
Si falta un clip, pone una tarjeta provisional. Uso: python3 novela/armar.py cap01 [--fps 60]
"""
import importlib, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, SR = 1080, 1920, 48000
FUENTE = "escena3d/fuentes"
COLOR = {"NARRADOR": (235, 235, 235), "POISON": (190, 110, 255), "ROSA": (255, 140, 190), "CAPSULO": (255, 90, 80)}
NOMBRE = {"NARRADOR": "", "POISON": "POISON", "ROSA": "ROSA", "CAPSULO": "DON CÁPSULO"}

def font(size, bold=True):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]:
        if os.path.exists(p): pass
    cands = [f for f in os.listdir(FUENTE) if f.lower().endswith((".ttf", ".otf"))] if os.path.isdir(FUENTE) else []
    anton = [f for f in cands if "anton" in f.lower()]
    if bold and anton: return ImageFont.truetype(f"{FUENTE}/{anton[0]}", size)
    return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", size)

# ---------- audio ----------
def rd(path):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"])
    return np.frombuffer(raw, np.float32).copy()

def nota(f, d, env_a=0.4, env_r=0.8):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * k * t + k) / k ** 1.3 for k in range(1, 6))
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * t)
    x = sum(np.sin(2 * np.pi * f * k * vib * t * (1 + 0.003 * j)) / k ** 1.4 for k in range(1, 6) for j in (-1, 1))
    env = np.minimum(1, t / env_a) * np.minimum(1, (d - t) / env_r).clip(0, 1)
    return x * env

def musica(total, golpes):
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [52, 56, 59]]  # Am F C E
    out = np.zeros(int((total + 2) * SR)); compas = 3.2; t = 0; i = 0
    while t < total + 1:
        for m in prog[i % 4]:
            n = nota(hz(m), compas + 0.6) * 0.05
            a = int(t * SR); out[a:a + len(n)] += n[:len(out) - a]
        b = nota(hz(prog[i % 4][0] - 12), compas + 0.4) * 0.06
        a = int(t * SR); out[a:a + len(b)] += b[:len(out) - a]
        t += compas; i += 1
    for g in golpes:  # golpe orquestal de telenovela
        d = 1.6; tt = np.arange(int(d * SR)) / SR
        s = sum(np.sin(2 * np.pi * hz(m) * tt) for m in (45, 52, 57, 60, 64)) * np.exp(-tt * 2.2) * 0.09
        s += np.random.default_rng(1).normal(0, 1, len(tt)) * np.exp(-tt * 18) * 0.05
        a = int(g * SR); out[a:a + len(s)] += s[:len(out) - a]
    return out[:int(total * SR)]

def mezcla(tl, golpes, dst):
    total = tl["total"]; voz = np.zeros(int(total * SR) + SR)
    for s in tl["tomas"]:
        for l in s["lineas"]:
            x = rd(l["wav"]); x = x / (np.abs(x).max() + 1e-9) * 0.8
            a = int(l["t0"] * SR); voz[a:a + len(x)] += x[:len(voz) - a]
    voz = voz[:int(total * SR)]
    mus = musica(total, golpes)
    env = np.convolve((np.abs(voz) > 0.02).astype(float), np.ones(SR // 5) / (SR // 5), "same")
    mus *= 1 - 0.55 * np.clip(env * 3, 0, 1)
    mix = voz + mus
    mix /= max(1, np.abs(mix).max() / 0.95)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ar", str(SR), dst], stdin=subprocess.PIPE)
    p.communicate(mix.astype(np.float32).tobytes())

# ---------- video ----------
def tarjeta(texto, sub):
    im = Image.new("RGB", (W, H), (18, 8, 26)); d = ImageDraw.Draw(im)
    d.text((W // 2, H // 2 - 40), texto, font=font(70), fill=(200, 160, 255), anchor="mm")
    d.text((W // 2, H // 2 + 50), sub, font=font(34, False), fill=(150, 150, 150), anchor="mm")
    return im

def base(C, tl, cap, fps, dst):
    tmp = f"build/novela_{cap}/tmp"; os.makedirs(tmp, exist_ok=True); lst = []
    for s, toma in zip(tl["tomas"], C.TOMAS):
        d = s["t1"] - s["t0"]; clip = f"novela/clips/{cap}/{s['id']}.mp4"; o = f"{tmp}/{s['id']}.mp4"
        vf = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={fps},tpad=stop_mode=clone:stop_duration=20,trim=duration={d:.3f},setpts=PTS-STARTPTS"
        if os.path.exists(clip):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", clip, "-vf", vf, "-an", "-c:v", "libx264", "-crf", "16", "-preset", "fast", "-pix_fmt", "yuv420p", o], check=True)
        else:
            png = f"{tmp}/{s['id']}.png"; tarjeta(f"TOMA {s['id'][1:]}", "falta el clip de IA").save(png)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", png, "-t", f"{d:.3f}", "-r", str(fps), "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", o], check=True)
        lst.append(f"file '{os.path.abspath(o)}'")
    open(f"{tmp}/lista.txt", "w").write("\n".join(lst))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{tmp}/lista.txt", "-c", "copy", dst], check=True)

def envolver(txt, f, maxw):
    lines, cur = [], ""
    for w in txt.split():
        p = (cur + " " + w).strip()
        if f.getlength(p) > maxw and cur: lines.append(cur); cur = w
        else: cur = p
    return lines + [cur]

def capa_subtitulo(pj, txt):
    """Subtítulo arriba, estilo noticiero: caja negra con texto blanco y etiqueta del personaje en su color."""
    im = Image.new("RGBA", (W, 520), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    f = font(66); lines = envolver(txt.upper(), f, 880); y = 70
    if NOMBRE[pj]:
        nf = font(40); tw = nf.getlength(NOMBRE[pj])
        d.rounded_rectangle((W / 2 - tw / 2 - 22, 10, W / 2 + tw / 2 + 22, 66), 12, fill=COLOR[pj] + (255,))
        d.text((W / 2, 38), NOMBRE[pj], font=nf, fill=(15, 10, 20), anchor="mm")
        y = 84
    for ln in lines:
        tw = f.getlength(ln)
        d.rounded_rectangle((W / 2 - tw / 2 - 24, y, W / 2 + tw / 2 + 24, y + 88), 14, fill=(0, 0, 0, 215))
        d.text((W / 2, y + 44), ln, font=f, fill=(255, 255, 255), anchor="mm"); y += 96
    return im

def capa_extra(txt):
    im = Image.new("RGBA", (W, 260), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = font(84)
    tw = f.getlength(txt)
    d.rounded_rectangle((W / 2 - tw / 2 - 40, 40, W / 2 + tw / 2 + 40, 200), 22, fill=(230, 30, 50, 240))
    d.text((W / 2, 120), txt, font=f, fill=(255, 255, 255), anchor="mm")
    return im

def titulo(C):
    im = Image.new("RGBA", (W, 420), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.text((W / 2, 120), f"CAPÍTULO {C.CAPITULO}", font=font(48), fill=(255, 215, 120), anchor="mm")
    d.text((W / 2, 230), C.TITULO.upper(), font=font(120), fill=(255, 255, 255), anchor="mm", stroke_width=6, stroke_fill=(70, 0, 90))
    return im

def componer(C, tl, cap, fps, base_mp4, audio, dst):
    capas = []  # (t0, t1, imagen, y, aparicion)
    for s in tl["tomas"]:
        for l in s["lineas"]:
            capas.append((l["t0"] - 0.05, l["t1"] + 0.25, capa_subtitulo(l["pj"], l["txt"]), 150))
        if s["extra"]:
            capas.append((s["t0"] + 0.6, s["t1"], capa_extra(s["extra"]), 1250))
    capas.append((0.2, 3.4, titulo(C), 1300))
    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", base_mp4, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(fps), "-i", "-",
                            "-i", audio, "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                            "-shortest", "-movflags", "+faststart", dst], stdin=subprocess.PIPE)
    n = 0; fb = W * H * 3
    while True:
        buf = dec.stdout.read(fb)
        if len(buf) < fb: break
        t = n / fps; im = Image.frombuffer("RGB", (W, H), buf)
        act = [c for c in capas if c[0] <= t < c[1]]
        if act:
            im = im.convert("RGBA")
            for t0, t1, cap_im, y in act:
                a = min(1, (t - t0) / 0.12, (t1 - t) / 0.12)
                s = 0.9 + 0.1 * min(1, (t - t0) / 0.12)
                c2 = cap_im.resize((int(W * s), int(cap_im.height * s))) if s < 1 else cap_im
                if a < 1: c2 = c2.copy(); c2.putalpha(c2.getchannel("A").point(lambda v: int(v * a)))
                im.alpha_composite(c2, ((W - c2.width) // 2, y + (cap_im.height - c2.height) // 2))
            im = im.convert("RGB")
        enc.stdin.write(im.tobytes()); n += 1
    enc.stdin.close(); enc.wait()

def main():
    cap = sys.argv[1]; fps = int(sys.argv[sys.argv.index("--fps") + 1]) if "--fps" in sys.argv else 60
    sys.path.insert(0, "."); C = importlib.import_module(f"novela.{cap}")
    tl = json.load(open(f"build/novela_{cap}/timeline.json"))
    golpes = [s["t0"] for s in tl["tomas"] if s["id"] in getattr(C, "GOLPES", [])]
    b = f"build/novela_{cap}"; mezcla(tl, golpes, f"{b}/audio.wav")
    base(C, tl, cap, fps, f"{b}/base.mp4")
    componer(C, tl, cap, fps, f"{b}/base.mp4", f"{b}/audio.wav", C.SALIDA if "--final" in sys.argv else f"{b}/prueba.mp4")
    print("listo")

if __name__ == "__main__":
    main()
