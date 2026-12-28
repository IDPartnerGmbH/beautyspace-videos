import json,base64,urllib.request,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
S=" Photorealistic editorial photograph, natural window light, warm neutral palette with soft blush and muted green accents, authentic European setting, real skin texture, 4:5 vertical composition, subject in the lower two thirds, calm uncluttered upper third. No text, no logos, no watermark."
P={
"k1":"A nail artist in her early thirties sits at her own kitchen table after work, chin in hand, thinking, a nail lamp, polish bottles and a half-full coffee mug pushed among family breakfast dishes.",
"k3":"An empty small commercial shop space under renovation, bare walls, a ladder, paint buckets, one boxed salon chair still in plastic wrap, daylight through the shop window.",
"k4":"A tidy professional manicure workstation in a bright shared beauty studio, clean desk, comfortable chair, lamp, small plant, nobody in the picture.",
"k6":"A confident hairdresser in her thirties smiling while working on a seated client's hair in a bright modern salon, seen from the side, relaxed atmosphere."}
def g(k):
    b={"contents":[{"parts":[{"text":P[k]+S}]}],"generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":"4:5"}}}
    r=subprocess.run(["curl","-sS","-m","100","-H","Content-Type: application/json","-d",json.dumps(b),"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent"],capture_output=True,text=True)
    d=json.loads(r.stdout)
    try:
        for p in d["candidates"][0]["content"]["parts"]:
            if "inlineData" in p: open(k+".png","wb").write(base64.b64decode(p["inlineData"]["data"])); return k,"ok"
    except Exception: pass
    return k,r.stdout[:400]
with ThreadPoolExecutor(4) as e: print(list(e.map(g,P)))
