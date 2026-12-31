#!/usr/bin/env python3
"""python3 werkzeug/paket.py 2026-12-30 : erzeugt fehlende KI-Szene und Bilder, Karussells, Reels und Kontrollbogen (<tag>/quellen/kontrolle-*.jpg).
Vorhandene quellen/szene.mp4 und quellen/<bild>.png werden wiederverwendet; zum Neuerzeugen loeschen."""
import base64,json,os,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
W=os.path.dirname(os.path.abspath(__file__)); D=sys.argv[1]; K=f"{D}/quellen"; os.makedirs(K,exist_ok=True)
J=json.load(open(f"{D}/paket.json")); G="https://generativelanguage.googleapis.com/v1beta/"
STIL=" Photorealistic editorial photograph, natural window light, warm neutral palette with soft blush and muted green accents, authentic European setting, real skin texture, 4:5 vertical composition, subject in the lower two thirds, calm uncluttered upper third. No text, no logos, no watermark."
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
A=[(f"{K}/szene.mp4","interactions",{"model":"gemini-omni-1.2-flash","input":J["video"],"response_format":{"type":"video","aspect_ratio":"9:16","duration":J.get("szene_dauer","7s")}},"video/")]
A+=[(f"{K}/{k}.png","models/gemini-3.1-flash-image:generateContent",{"contents":[{"parts":[{"text":p+(STIL.replace("4:5",J["formate"][k]) if k in J.get("formate",{}) else STIL)}]}],"generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":J.get("formate",{}).get(k,"4:5")}}},"image/") for k,p in J["bilder"].items()]
with ThreadPoolExecutor(5) as e: F=[x for x in e.map(job,A) if x]
if F: sys.exit("\n".join(F))
subprocess.run(["node",f"{W}/paket.js",D],check=True)
# optional: quellen/musik.mp3 loest ab 4,7 s den Szenenton ab; "schluss_handy": true zeigt am Schluss quellen/handy-<l>.png (werkzeug/handy.js)
M=os.path.exists(f"{K}/musik.mp3")
TON="[0:a]aresample=48000,afade=t=out:st=4.55:d=0.15,apad[s];[3:a]aresample=48000,volume=2.2,atrim=0:2.3,afade=t=in:d=0.25,afade=t=out:st=1.8:d=0.5,adelay=4700:all=1[m];[s][m]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.9[ton];"
def ablauf(l):
    # "ablauf": Liste {von,bis,typ schild|blase|handy|handy_tipp|handy_an}, Texte je Sprache in "ablauf" in gleicher Reihenfolge; "dauer" Gesamtlaenge, "musik_ab" Tonwechsel
    A=J["ablauf"];T=J["dauer"];m=J.get("musik_ab",T);I=[];f=f"[0:v]scale=1080:1920:flags=lanczos,tpad=stop_mode=clone:stop_duration={T}[v0];"
    for i,a in enumerate(A):
        I+=["-loop","1","-t",str(T),"-i",f"{K}/{l}-s{i}.png"]
        y=":x='6*sin(40*t)':y='5*cos(33*t)'" if a["typ"]=="blase" else ""
        f+=f"[v{i}][{i+1}:v]overlay=enable='gte(t,{a['von']})*lt(t,{a['bis']})'{y}[v{i+1}];"
    if M:
        I+=["-ss","30","-t",str(T),"-i",f"{K}/musik.mp3"];n=len(A)+1
        f+=f"[0:a]aresample=48000,afade=t=out:st={m-.15}:d=0.15,apad[s];[{n}:a]aresample=48000,volume=2.2,atrim=0:{T-m},afade=t=in:d=0.3,afade=t=out:st={T-m-.6}:d=0.6,adelay={int(m*1000)}:all=1[m];[s][m]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.9[ton]"
    else: f+="[0:a]apad[ton]"
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{K}/szene.mp4",*I,"-filter_complex",f,"-map",f"[v{len(A)}]","-map","[ton]","-t",str(T),"-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-c:a","aac","-movflags","+faststart",f"{D}/{l}/reel.mp4"],check=True)
def reel(l):
    if J.get("ablauf"): ablauf(l)
    else: subprocess.run(["ffmpeg","-v","error","-y","-i",f"{K}/szene.mp4","-loop","1","-t","7","-i",f"{K}/{l}-a.png","-loop","1","-t","7","-i",f"{K}/{l}-b.png",*(["-ss","30","-t","7","-i",f"{K}/musik.mp3"] if M else []),"-filter_complex",(TON if M else "")+"[0:v]scale=1080:1920:flags=lanczos[v];[v][1:v]overlay=enable='lt(t,4.7)'[x];[x][2:v]overlay=enable='gte(t,4.7)'[o]","-map","[o]","-map","[ton]" if M else "0:a?","-t","7","-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-c:a","aac","-movflags","+faststart",f"{D}/{l}/reel.mp4"],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{D}/{l}/reel.mp4","-vf",f"crop=1080:1440:0:240,fps={8/J.get('dauer',7)},scale=300:-1,tile=8x1","-frames:v","1",f"{K}/kontrolle-reel-{l}.jpg"],check=True)
    if J["sprachen"][l]["folien"]: subprocess.run(["ffmpeg","-v","error","-y","-i",f"{D}/{l}/karussell-%d.jpg","-vf",f"scale=440:-1,tile={len(J['sprachen'][l]['folien'])}x1","-frames:v","1",f"{K}/kontrolle-karussell-{l}.jpg"],check=True)
with ThreadPoolExecutor(4) as e: list(e.map(reel,J["sprachen"]))
print("fertig",D)
