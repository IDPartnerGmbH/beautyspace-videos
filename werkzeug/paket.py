#!/usr/bin/env python3
"""python3 werkzeug/paket.py 2026-12-30 : erzeugt fehlende KI-Szene und Bilder, Karussells, Reels und Kontrollbogen (<tag>/quellen/kontrolle-*.jpg).
Vorhandene quellen/szene.mp4 und quellen/<bild>.png werden wiederverwendet; zum Neuerzeugen loeschen."""
import base64,json,os,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
W=os.path.dirname(os.path.abspath(__file__)); D=sys.argv[1]; K=f"{D}/quellen"; os.makedirs(K,exist_ok=True)
J=json.load(open(f"{D}/paket.json")); DAUER=J.get("dauer",7); G="https://generativelanguage.googleapis.com/v1beta/"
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
A=[(f"{K}/szene.mp4","interactions",{"model":"gemini-omni-1.2-flash","input":J["video"],"response_format":{"type":"video","aspect_ratio":"9:16","duration":f"{DAUER}s"}},"video/")]
A+=[(f"{K}/{k}.png","models/gemini-3.1-flash-image:generateContent",{"contents":[{"parts":[{"text":p+STIL}]}],"generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":"4:5"}}},"image/") for k,p in J["bilder"].items()]
with ThreadPoolExecutor(5) as e: F=[x for x in e.map(job,A) if x]
if F: sys.exit("\n".join(F))
subprocess.run(["node",f"{W}/paket.js",D],check=True)
def reel(l):
    t=J["sprachen"][l];d=DAUER;X=t.get("texte") or [[0,2.2],[5,7]]
    frei="*".join(f"not(gte(t,{x[0]})*lt(t,{x[1]}))" for x in X)
    V="[0:v]scale=1080:1920:flags=lanczos[v]"
    if J.get("oben_strecken"):  # [von,auf] Pixel: ruhige Flaeche oben strecken, Szene rutscht nach unten
        q,z=J["oben_strecken"]; V=f"[0:v]scale=1080:1920:flags=lanczos,split[p][q];[p]crop=1080:{q}:0:0,scale=1080:{z}[p1];[q]crop=1080:{1920-z}:0:{q}[q1];[p1][q1]vstack,setsar=1[v]"
    f=V+";[v][1:v]overlay=enable='"+frei+"'[o0]"
    for i,x in enumerate(X): f+=f";[o{i}][{i+2}:v]overlay=enable='gte(t,{x[0]})*lt(t,{x[1]})'[o{i+1}]"
    e=sum([["-loop","1","-t",str(d),"-i",f"{K}/{l}-{x}.png"] for x in ["u"]+[f"t{i}" for i in range(len(X))]],[])
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{K}/szene.mp4"]+e+["-filter_complex",f,"-map",f"[o{len(X)}]","-map","0:a?","-t",str(d),"-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-c:a","aac","-movflags","+faststart",f"{D}/{l}/reel.mp4"],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{D}/{l}/reel.mp4","-vf",f"fps=10/{d},scale=300:-1,tile=10x1","-frames:v","1",f"{K}/kontrolle-reel-{l}.jpg"],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{D}/{l}/karussell-%d.jpg","-vf",f"scale=440:-1,tile={len(J['sprachen'][l]['folien'])}x1","-frames:v","1",f"{K}/kontrolle-karussell-{l}.jpg"],check=True)
with ThreadPoolExecutor(4) as e: list(e.map(reel,J["sprachen"]))
print("fertig",D)
