#!/usr/bin/env python3
"""python3 werkzeug/clip.py nuetzlich/clips.json [ordner mit quellvideos] : 7-Sekunden-Clips aus Bildschirmaufnahmen (1080x1920).
Je Clip: name, titel [Frage, Loesung, Schluss], info (Zusatzzeile Titelbild), wechsel (2 Zeiten), szenen [quelle, start, dauer, y, (x, breite)].
Bild ohne Schrift liegt in <ordner>/roh/<name>.mp4 und wird wiederverwendet; zum Neuschneiden loeschen."""
import json,os,subprocess,sys,tempfile
from concurrent.futures import ThreadPoolExecutor
W=os.path.dirname(os.path.abspath(__file__));J=json.load(open(sys.argv[1]));S=sys.argv[2] if len(sys.argv)>2 else "";Z=os.path.dirname(sys.argv[1]);os.makedirs(f"{Z}/roh",exist_ok=True)
JS=r"""
const {chromium}=require('playwright');const fs=require('fs');const [,,Q,T,O]=process.argv;const F=x=>'data:font/woff2;base64,'+fs.readFileSync(Q+'/'+x+'.woff2').toString('base64');
const css=`@font-face{font-family:A;font-weight:100 900;font-stretch:62% 125%;src:url(${F('archivo-latin')})}@font-face{font-family:I;font-weight:100 900;src:url(${F('inter-latin')})}*{margin:0;box-sizing:border-box}html,body{background:transparent}.v{width:1080px;height:1920px;position:relative;text-align:center;overflow:hidden}
.k{position:absolute;left:40px;top:575px;width:1000px;height:830px;border-radius:44px;box-shadow:0 0 0 2000px #17181c}.dim{background:rgba(23,24,28,.72);box-shadow:0 0 0 2000px #17181c}
.b{position:absolute;top:1424px;width:100%;font:600 34px I;color:#dfe0da}
.h{position:absolute;left:80px;right:80px;background:#c6f432;color:#17181c;border-radius:40px;padding:26px 24px 24px;font:900 72px/1.06 A;font-stretch:108%;letter-spacing:-.02em;white-space:nowrap}.g{padding:46px 24px 40px;font-size:74px;transform:translateY(-50%)}.h small{display:block;font:700 40px I;letter-spacing:0;margin-top:22px}
.w{border-top:3px solid #17181c;margin:20px 20px 0;padding-top:16px;font-size:52px}.g .w{margin-top:30px;padding-top:26px;font-size:62px}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const t=JSON.parse(T);
for(let i=0;i<3;i++){const g=i!=1;await p.setContent(`<style>${css}</style><div class="v"><div class="k ${g?'dim':''}"></div><div class="b">Beispielansicht mit Musterdaten</div><div class="h ${g?'g':''}" style="top:${g?960:250}px">${t[i]}${g?`<small>${i?'Neu: in Wien und ganz Österreich':t[3]}</small>`:''}<div class="w">trainingsraummieten.at</div></div></div>`);await p.evaluate(()=>document.fonts.ready);
const w=await p.evaluate(()=>{const e=document.querySelector('.h');return [e.scrollWidth-e.clientWidth,Math.round(e.getBoundingClientRect().bottom)]});if(w[0]>0||(!g&&w[1]>560))console.log('OVERLAP',t[i],w);await p.screenshot({path:O+'h'+i+'.png',omitBackground:true})}await b.close()})()"""
def ff(*a): subprocess.run(["ffmpeg","-v","error","-y",*map(str,a)],check=True)
def bau(c):
    roh=f"{Z}/roh/{c['name']}.mp4"
    if not os.path.exists(roh):
        e=[];f=[]
        for i,s in enumerate(c["szenen"]):
            q,a,l,y=s[:4];x,w=s[4:] or (0,1080);e+=["-ss",a,"-t",l,"-i",f"{S}/{q}"];f.append(f"[{i}:v]crop={w}:{int(w*.83)}:{x}:{y},scale=1000:830,setsar=1,fps=30,setpts=PTS-STARTPTS[s{i}]")
        n=len(f);f.append("".join(f"[s{i}]" for i in range(n))+f"concat=n={n}:v=1,tpad=stop_mode=clone:stop_duration=7[o]")
        ff(*e,"-filter_complex",";".join(f),"-map","[o]","-t",7,"-an","-c:v","libx264","-crf",15,"-pix_fmt","yuv420p",roh)
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(["node",f"{W}/_clip.js",W,json.dumps(c["titel"]+[c["info"]]),d+"/"],check=True);a,b=c["wechsel"]
        ff("-i",roh,*sum((["-loop",1,"-t",7,"-i",f"{d}/h{i}.png"] for i in range(3)),[]),"-f","lavfi","-t",7,"-i","anullsrc=r=48000:cl=stereo","-filter_complex",f"[0:v]pad=1080:1920:40:575:0x17181c[v];[v][1:v]overlay=enable='lt(t,{a})'[x];[x][2:v]overlay=enable='gte(t,{a})*lt(t,{b})'[y];[y][3:v]overlay=enable='gte(t,{b})'[o]","-map","[o]","-map","4:a","-t",7,"-c:v","libx264","-crf",18,"-pix_fmt","yuv420p","-c:a","aac","-movflags","+faststart",f"{Z}/{c['name']}.mp4")
open(f"{W}/_clip.js","w").write(JS)
with ThreadPoolExecutor(3) as e: list(e.map(bau,J))
os.remove(f"{W}/_clip.js")
