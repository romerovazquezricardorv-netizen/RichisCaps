"""Genera las voces de cada personaje (Edge TTS, gratis) y la línea de tiempo del capítulo.
Uso: python3 novela/voces.py cap01
"""
import asyncio, importlib, json, os, subprocess, sys
import edge_tts

DICHO = {"Poison": "Puasón", "Poison.": "Puasón.", "Poison?": "Puasón?", "Dior,": "Diór,"}

def para_voz(t):
    return " ".join(DICHO.get(w, w) for w in t.split())

async def una(texto, voz, tono, vel, dst):
    c = edge_tts.Communicate(para_voz(texto), voz, pitch=tono, rate=vel, proxy=os.environ.get("HTTPS_PROXY"))
    await c.save(dst)

def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))

def main(cap):
    C = importlib.import_module(f"novela.{cap}")
    out = f"build/novela_{cap}/voces"; os.makedirs(out, exist_ok=True)
    tl, t = [], 0.0
    for tid, quien, prompt, lineas, extra in C.TOMAS:
        ini, cur, ls = t, t + 0.35, []
        for i, (pj, txt) in enumerate(lineas):
            mp3 = f"{out}/{tid}_{i}.mp3"; wav = mp3[:-4] + ".wav"
            if not os.path.exists(wav):
                asyncio.run(una(txt, *C.VOCES[pj], mp3))
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse", "-ar", "48000", "-ac", "1", wav], check=True)
            d = dur(wav)
            ls.append(dict(pj=pj, txt=txt, wav=wav, t0=round(cur, 3), t1=round(cur + d, 3)))
            cur += d + 0.35
        fin = max(cur + 0.15, ini + (2.6 if lineas else 3.0))
        tl.append(dict(id=tid, t0=round(ini, 3), t1=round(fin, 3), lineas=ls, extra=extra))
        t = fin
    json.dump(dict(total=t, tomas=tl), open(f"build/novela_{cap}/timeline.json", "w"), ensure_ascii=False, indent=1)
    for s in tl:
        print(s["id"], f"{s['t1']-s['t0']:.1f}s", " | ".join(l["txt"] for l in s["lineas"]))
    print(f"TOTAL {t:.1f}s")

if __name__ == "__main__":
    sys.path.insert(0, "."); main(sys.argv[1])
