#!/usr/bin/env python3
"""Erstellt einen Werbeclip: python3 werkzeug/clip.py job.json
job: {"name": "02-...", "prompt": "...", "texte": [{"bis": 2.1, "zeilen": [..]}, {"bis": 6, "zeilen": [..], "gold": "..."}], "dauer": 6,
 "foto": "fotos/x.jpg", "foto_mitte": 0.5}  foto: echtes Bild unter dem letzten Text, foto_mitte: Ausschnitt 0 links bis 1 rechts"""
import base64, json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(H)
GRUEN, GOLD = (23, 63, 53, 255), (224, 190, 104)
ft = lambda w, s: ImageFont.truetype(f"{H}/fonts/Barlow-{w}.ttf", s)

def tafel(pfad, zeilen, gold=None):
    im = Image.new("RGBA", (1080, 1920)); d = ImageDraw.Draw(im)
    a, b, fa, fb = "beautyspace.at", "Beauty Coworking in Wien", ft("Bold", 76), ft("SemiBold", 46)
    w = max(d.textlength(a, font=fa), d.textlength(b, font=fb))
    d.rounded_rectangle((70, 150, 150 + w, 330), 28, fill=GRUEN)
    d.text((110, 214), a, font=fa, fill="white", anchor="lm"); d.text((110, 287), b, font=fb, fill=GOLD, anchor="lm")
    f, g = ft("Bold", 82), ft("SemiBold", 62)
    w = max([d.textlength(z, font=f) for z in zeilen] + ([d.textlength(gold, font=g)] if gold else []))
    if w > 790: sys.exit(f"Textzeile zu lang ({w:.0f} > 790): {zeilen} {gold}")
    y = 1480 - (92 * len(zeilen) + (82 if gold else 0) + 64)
    d.rounded_rectangle((70, y, 158 + w, 1480), 34, fill=GRUEN); y += 32
    for z in zeilen: d.text((114, y + 46), z, font=f, fill="white", anchor="lm"); y += 92
    if gold: d.text((114, y + 44), gold, font=g, fill=GOLD, anchor="lm")
    im.save(pfad)

def video(prompt, dauer, ziel):
    body = {"model": "gemini-omni-1.2-flash", "input": prompt, "response_format": {"type": "video", "aspect_ratio": "9:16", "duration": f"{dauer}s", "resolution": "720p"}}
    r = subprocess.run(["curl", "-sS", "-m", "570", "-H", "Content-Type: application/json", "-d", json.dumps(body), "https://generativelanguage.googleapis.com/v1beta/interactions"], capture_output=True, text=True)
    fund = []
    def geh(o):
        if isinstance(o, dict):
            if isinstance(o.get("data"), str) and len(o["data"]) > 10000: fund.append(o["data"])
            for v in o.values(): geh(v)
        elif isinstance(o, list):
            for v in o: geh(v)
    geh(json.loads(r.stdout or "{}"))
    if not fund: sys.exit("Kein Video erhalten: " + r.stdout[:600] + r.stderr)
    open(ziel, "wb").write(base64.b64decode(fund[0]))

if __name__ == "__main__":
    job = json.load(open(sys.argv[1])); t = tempfile.mkdtemp(); dauer = job.get("dauer", 6)
    roh = job.get("roh") or f"{t}/roh.mp4"
    for i, x in enumerate(job["texte"]): tafel(f"{t}/{i}.png", x["zeilen"], x.get("gold"))
    if not job.get("roh"): video(job["prompt"], dauer, roh)
    fc, letzt, von = "[0]scale=1080:1920:flags=lanczos,setsar=1[v]", "v", 0
    for i, x in enumerate(job["texte"]):
        fc += f";[{letzt}][{i+1}]overlay=enable='gte(t,{von})*lt(t,{x['bis'] if i < len(job['texte'])-1 else 99})'[o{i}]"; letzt, von = f"o{i}", x["bis"]
    extra = []
    if job.get("foto"):
        n, start = len(job["texte"]) + 1, job["texte"][-2]["bis"]
        extra = ["-loop", "1", "-framerate", "24", "-t", str(dauer), "-i", f"{ROOT}/{job['foto']}"]
        fc = (f"[{n}]scale=1188:2112:force_original_aspect_ratio=increase:flags=lanczos,crop=1188:2112:(iw-1188)*{job.get('foto_mitte', 0.5)}:0,"
              f"crop=1080:1920:'108*max(0,t-{start})/{dauer-start}':96,setsar=1[f];" + fc.replace("[v];", "[r];[r][f]overlay=enable='gte(t," + str(start) + ")':eof_action=pass[v];", 1))
    aus = f"{ROOT}/{job['name']}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", roh] + [a for i in range(len(job["texte"])) for a in ("-i", f"{t}/{i}.png")] + extra + ["-filter_complex", fc + f";[{letzt}]format=yuv420p[z]", "-map", "[z]", "-map", "0:a?", "-t", str(dauer), "-c:v", "libx264", "-crf", "18", "-preset", "fast", "-r", "24", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", aus], check=True)
    bogen = f"/tmp/{job['name']}-bogen.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", aus, "-vf", f"fps=1,scale=360:-1,tile={dauer}x1", "-frames:v", "1", bogen], check=True)
    print("fertig:", aus, "| Kontaktbogen:", bogen, "| Rohvideo:", roh)
