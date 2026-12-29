#!/usr/bin/env python3
"""python3 werkzeug/clip.py nuetzlich/clips.json <ordner mit quellvideos> : baut 7-Sekunden-Clips aus Bildschirmaufnahmen (1080x1920).
Je Clip: name, titel (3 Texte), wechsel (2 Zeiten), szenen [quelle, start, dauer, y] (Ausschnitt 1080x977 ab y)."""
import json,os,subprocess,sys,tempfile
W=os.path.dirname(os.path.abspath(__file__));J=json.load(open(sys.argv[1]));S=sys.argv[2];Z=os.path.dirname(sys.argv[1])
JS=r"""
const {chromium}=require('playwright');const fs=require('fs');const [,,Q,T,O]=process.argv;const F=x=>'data:font/woff2;base64,'+fs.readFileSync(Q+'/'+x+'.woff2').toString('base64');
const css=`@font-face{font-family:A;font-weight:100 900;font-stretch:62% 125%;src:url(${F('archivo-latin')})}@font-face{font-family:I;font-weight:100 900;src:url(${F('inter-latin')})}*{margin:0;box-sizing:border-box}html,body{background:transparent}.v{width:1080px;height:1920px;position:relative;color:#fff;text-align:center}
.n{position:absolute;top:270px;width:100%;font:900 58px A;font-stretch:112%;letter-spacing:-.02em}.n b{color:#c6f432}.h{position:absolute;top:400px;left:90px;right:90px;height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 78px/1.06 A;font-stretch:108%;letter-spacing:-.02em;white-space:nowrap}.l{background:#c6f432;color:#17181c;border-radius:34px;font-size:72px}.h small{font:700 38px I;letter-spacing:0;margin-top:16px}
.b{position:absolute;top:1602px;width:100%;font:500 26px I;color:#a9acb2}.k{position:absolute;left:40px;top:680px;width:1000px;height:905px;border-radius:44px;box-shadow:0 0 0 2000px #17181c}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const s=async(n,h)=>{await p.setContent(`<style>${css}</style><div class="v" style="overflow:hidden">${h}</div>`);await p.evaluate(()=>document.fonts.ready);const w=await p.evaluate(()=>{const e=document.querySelector('.h');return e?e.scrollWidth-e.clientWidth:0});if(w>0)console.log('OVERLAP',O,n,w);await p.screenshot({path:O+n+'.png',omitBackground:true})};
await s('r','<div class="k"></div><div class="n">trainingsraum<b>mieten</b>.at</div><div class="b">Beispielansicht mit Musterdaten</div>');
const t=JSON.parse(T);for(let i=0;i<3;i++)await s('h'+i,`<div class="h ${i==2?'l':''}">${t[i]}${i==2?'<small>Neu: in Wien und ganz Österreich</small>':''}</div>`);await b.close()})()"""
def bau(c):
    with tempfile.TemporaryDirectory() as d:
        open(f"{W}/_clip.js","w").write(JS);subprocess.run(["node",f"{W}/_clip.js",W,json.dumps(c["titel"]),d+"/"],check=True)
        e=[];f=[]
        for i,(q,a,l,y) in enumerate(c["szenen"]):
            e+=["-ss",str(a),"-t",str(l),"-i",f"{S}/{q}"];f.append(f"[{i}:v]crop=1080:977:0:{y},scale=1000:905,setsar=1,fps=30,setpts=PTS-STARTPTS[s{i}]")
        n=len(c["szenen"]);a,b=c["wechsel"]
        for x in "r","h0","h1","h2": e+=["-loop","1","-t","7","-i",f"{d}/{x}.png"]
        f.append("".join(f"[s{i}]" for i in range(n))+f"concat=n={n}:v=1,tpad=stop_mode=clone:stop_duration=7,pad=1080:1920:40:680:0x17181c[v]")
        f.append(f"[v][{n}:v]overlay[w];[w][{n+1}:v]overlay=enable='lt(t,{a})'[x];[x][{n+2}:v]overlay=enable='gte(t,{a})*lt(t,{b})'[y];[y][{n+3}:v]overlay=enable='gte(t,{b})'[o]")
        subprocess.run(["ffmpeg","-v","error","-y"]+e+["-f","lavfi","-t","7","-i","anullsrc=r=48000:cl=stereo","-filter_complex",";".join(f),"-map","[o]","-map",f"{n+4}:a","-t","7","-c:v","libx264","-crf","18","-pix_fmt","yuv420p","-c:a","aac","-movflags","+faststart",f"{Z}/{c['name']}.mp4"],check=True)
for c in J: bau(c)
os.remove(f"{W}/_clip.js")
