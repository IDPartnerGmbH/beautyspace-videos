#!/usr/bin/env python3
"""python3 werkzeug/paket.py 2026-12-30 : erzeugt fehlende KI-Szene und Bilder, Karussells, Reels und Kontrollbogen (<tag>/quellen/kontrolle-*.jpg).
Vorhandene quellen/szene.mp4 und quellen/<bild>.png werden wiederverwendet; zum Neuerzeugen loeschen."""
import base64,json,os,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
W=os.path.dirname(os.path.abspath(__file__)); D=sys.argv[1]; K=f"{D}/quellen"; os.makedirs(K,exist_ok=True)
J=json.load(open(f"{D}/paket.json")); G="https://generativelanguage.googleapis.com/v1beta/"
STIL=" Photorealistic editorial photograph, natural window light, neutral palette of graphite, white and light wood with one small lime green accent, authentic Austrian setting, real skin texture, 4:5 vertical composition, subject in the lower two thirds, calm uncluttered upper third. No text, no logos, no watermark."
def post(p,b):
    r=subprocess.run(["curl","-sS","-m","240","-H","Content-Type: application/json","-d","@-",G+p],input=json.dumps(b),capture_output=True,text=True)
    try: return json.loads(r.stdout)
    except ValueError: return {"error":(r.stdout+r.stderr)[:400]}
def daten(d,typ):
    if isinstance(d,dict):
        if str(d.get("mime_type") or d.get("mimeType") or "").startswith(typ) and d.get("data"): return d["data"]
        d=d.values()
    elif not isinstance(d,list): return None
    for x in d:
        y=daten(x,typ)
        if y: return y
def job(a):
    ziel,p,b,typ=a
    if os.path.exists(ziel): return None
    d=post(p,b); x=daten(d,typ)
    if not x: return f"FEHLER {ziel}: {json.dumps(d)[:500]}"
    open(ziel,"wb").write(base64.b64decode(x))
A=[(f"{K}/szene.mp4","interactions",{"model":"gemini-omni-1.2-flash","input":J["video"],"response_format":{"type":"video","aspect_ratio":"9:16","duration":"7s"}},"video/")]
A+=[(f"{K}/{k}.png","models/gemini-3.1-flash-image:generateContent",{"contents":[{"parts":[{"text":p+STIL}]}],"generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":"4:5"}}},"image/") for k,p in J["bilder"].items()]
with ThreadPoolExecutor(5) as e: F=[x for x in e.map(job,A) if x]
if F: sys.exit("\n".join(F))
subprocess.run(["node",f"{W}/paket.js",D],check=True)
def reel(l):
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{K}/szene.mp4"]+sum([["-loop","1","-t","7","-i",f"{K}/{l}-{x}.png"] for x in "abu"],[])+["-filter_complex","[0:v]scale=1080:1920:flags=lanczos[v];[1:v]format=rgba,fade=out:st=2.0:d=0.2:alpha=1[a];[2:v]format=rgba,fade=in:st=5.1:d=0.25:alpha=1[b];[v][a]overlay=enable='lt(t,2.25)'[x];[x][b]overlay=enable='gte(t,5.1)'[y];[y][3:v]overlay","-t","7","-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-c:a","aac","-movflags","+faststart",f"{D}/{l}/reel.mp4"],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{D}/{l}/reel.mp4","-vf","fps=8/7,scale=300:-1,tile=8x1","-frames:v","1",f"{K}/kontrolle-reel-{l}.jpg"],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{D}/{l}/karussell-%d.jpg","-vf",f"scale=440:-1,tile={len(J['sprachen'][l]['folien'])}x1","-frames:v","1",f"{K}/kontrolle-karussell-{l}.jpg"],check=True)
with ThreadPoolExecutor(4) as e: list(e.map(reel,J["sprachen"]))
print("fertig",D)
