// Aufruf: node werkzeug/paket.js 2026-12-29   (liest <tag>/paket.json und <tag>/quellen/*.png)
// Aussehen trainingsraummieten.at: Graphit #17181c, Limette #c6f432 (darauf nur dunkle Schrift), Archivo Black breit, Inter.
const {chromium}=require('playwright');const fs=require('fs');const Q=__dirname;
const D=process.argv[2];const J=JSON.parse(fs.readFileSync(`${D}/paket.json`));const K=`${D}/quellen`;
const I={};for(const k in J.bilder)I[k]='data:image/png;base64,'+fs.readFileSync(`${K}/${k}.png`).toString('base64');
const SYM='Symbolbild, mit KI erstellt';
const icon=h=>`<svg height="${h}" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#17181c"/><rect x="14" y="14" width="36" height="9" rx="2" fill="#fff"/><rect x="27.5" y="14" width="9" height="36" rx="2" fill="#fff"/><circle cx="47" cy="45" r="6" fill="#c6f432"/></svg>`;
const name='trainingsraum<b>mieten</b>.at';
const F=x=>'data:font/woff2;base64,'+fs.readFileSync(`${Q}/${x}.woff2`).toString('base64');
const U='unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122';
const css=`@font-face{font-family:A;font-weight:100 900;font-stretch:62% 125%;src:url(${F('archivo-latin-ext')})}@font-face{font-family:A;font-weight:100 900;font-stretch:62% 125%;src:url(${F('archivo-latin')});${U}}
@font-face{font-family:I;font-weight:100 900;src:url(${F('inter-latin-ext')})}@font-face{font-family:I;font-weight:100 900;src:url(${F('inter-latin')});${U}}
*{box-sizing:border-box;margin:0}body{font-family:I;color:#fff}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;background:#17181c;padding:110px 140px;text-align:center}
.ph{position:absolute;left:0;width:100%;object-fit:cover}.c{position:relative;z-index:2}
h1,h2,.d{font-family:A;font-weight:900;font-stretch:118%;letter-spacing:-.02em;line-height:1.04;text-wrap:balance}h1,h2{text-transform:uppercase}
p{text-wrap:balance;font-size:42px;line-height:1.36;font-weight:500;color:#dfe0da}.lime{color:#c6f432}
.logo{position:absolute;left:0;right:0;bottom:92px;height:50px;display:flex;justify-content:center;align-items:center;font:900 42px A;font-stretch:118%;letter-spacing:-.02em;z-index:3;color:#fff}.logo b,.pill b{color:#c6f432;font-weight:900}
.sym{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;bottom:84px;font-size:28px;font-weight:600;z-index:3;color:#dfe0da;background:#17181c;border-radius:14px;padding:6px 18px}
.panel{position:absolute;left:0;right:0;bottom:0;background:#17181c;padding:56px 140px 160px;z-index:2}
li{list-style:none;font-size:46px;font-weight:600;padding:34px 0;border-top:2px solid #3a3c42;text-wrap:balance}ul{padding:0;margin-top:50px}
.nr{display:inline-flex;align-items:center;justify-content:center;padding:0 28px;min-width:120px;height:120px;border-radius:28px;background:#c6f432;color:#17181c;font:900 76px A;font-stretch:118%}
.row{text-align:left;display:flex;justify-content:space-between;align-items:flex-end;gap:30px;padding:44px 0;border-top:3px solid #fff}.row .l{font-size:44px;font-weight:700}.row .t{font-size:34px;color:#a9acb2;margin-top:8px}.num{font:900 100px A;font-stretch:110%;letter-spacing:-.03em;white-space:nowrap}
.s:after{content:'';position:absolute;left:0;right:0;bottom:0;height:16px;background:#c6f432;z-index:5}
.v{width:1080px;height:1920px;position:relative}
.pill{position:absolute;top:285px;left:50%;transform:translateX(-50%);display:flex;gap:18px;align-items:center;background:#17181c;border-radius:34px;padding:16px 38px 20px;font:900 56px A;font-stretch:112%;letter-spacing:-.02em;white-space:nowrap}
.card{position:absolute;left:50%;transform:translateX(-50%);width:max-content;max-width:900px;text-align:center;background:rgba(198,244,50,.65);color:#17181c;border-radius:34px;padding:18px 40px 22px;line-height:1.08}.card small{display:block;font:700 38px I;letter-spacing:0;margin-top:14px}.web{border-top:3px solid #17181c;margin-top:20px;padding-top:14px;font:900 50px A;font-stretch:112%;letter-spacing:-.02em}.solo{border:0;margin:0;padding:4px 0}
.block{position:absolute;z-index:3;left:110px;right:110px;text-align:center}.block .web{border-color:#5a5d64;color:#fff;font-size:46px;margin-top:34px;padding-top:26px}.block .web b{color:#c6f432}.block.li{background:rgba(198,244,50,.65);color:#17181c;border-radius:34px;padding:40px 30px 34px}.block.li p{color:#17181c}.block.li .web,.block.li .web b{color:#17181c;border-color:#17181c}`;
// Folientypen: cover{bild,h,sub} foto{bild,nr,h,sub} text{h,sub|liste|bloecke[[nr,h,p]]} rechnung{h,ort,zeilen[[l,d,zahl]x2],fazit,quelle} ende{bild,h,sub}
const nr=n=>n?`<div class="nr">${n}</div>`:'';
const web=`<div class="web">${name}</div>`;
// Text und Webadresse immer zusammen in einem Block (.block), nie verteilt.
const slide=f=>{const sy=f.bild?`<div class="sym">${SYM}</div>`:'';const pic=(t,h)=>`<img class="ph" style="top:${t}px;height:${h}px;object-position:${f.pos||'50% 60%'}" src="${I[f.bild]}">`;
 const unten=(px)=>`${pic(0,f.foto_h||680)}<div class="block" style="top:${(f.foto_h||680)-60}px">${f.nr?nr(f.nr):'<div style="height:110px"></div>'}<h2 style="font-size:${f.px||px}px;margin-top:26px">${f.h}</h2><p style="margin-top:16px;font-size:38px">${f.sub||''}</p>${web}</div>${sy}`;
 if(f.typ=='cover')return`${pic(0,1350)}<div class="block li" style="top:${f.oben||150}px"><h1 style="font-size:${f.px||66}px">${f.h}</h1>${f.sub?`<p style="font-size:42px;font-weight:700;margin-top:18px">${f.sub}</p>`:''}${web}</div>${sy}`;
 if(f.typ=='foto')return unten(50);
 if(f.typ=='ende')return unten(56);
 if(f.typ=='text')return`<div class="block" style="top:50%;transform:translateY(-50%)">${f.h?`<h2 style="font-size:72px">${f.h}</h2>`:''}${f.sub?`<p style="margin-top:30px;font-size:46px">${f.sub}</p>`:''}${f.liste?`<ul>${f.liste.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${(f.bloecke||[]).map((b,n)=>`<div style="margin-top:${n?70:0}px">${nr(b[0])}<h2 style="font-size:56px;margin-top:26px">${b[1]}</h2><p style="margin-top:16px;font-size:41px">${b[2]}</p></div>`).join('')}${web}</div>`;
 if(f.typ=='rechnung')return`<div class="block" style="top:50%;transform:translateY(-50%)"><h2 style="font-size:64px">${f.h}</h2><p style="margin:16px 0 50px">${f.ort}</p>${f.zeilen.map((z,n)=>`<div class="row"><div><div class="l">${z[0]}</div><div class="t">${z[1]}</div></div><div class="num ${n?'':'lime'}">${z[2]}</div></div>`).join('')}<p style="border-top:3px solid #fff;padding-top:36px;font-size:46px;font-weight:600">${f.fazit}</p>${web}</div><div class="sym">${f.quelle}</div>`;
 throw Error('Folientyp '+f.typ)};
(async()=>{const b=await chromium.launch();for(const [l,t] of Object.entries(J.sprachen)){
 const out=`${D}/${l}`;fs.mkdirSync(out,{recursive:true});const p=await b.newPage({viewport:{width:1080,height:1350}});
 for(let n=0;n<t.folien.length;n++){const f=t.folien[n];await p.setContent(`<html lang="${l}"><style>${css}</style><div class="s">${slide(f)}</div></html>`);await p.evaluate(()=>document.fonts.ready);
  const o=await p.evaluate(()=>{const e=document.querySelector('.block').getBoundingClientRect(),y=document.querySelector('.sym');let w=0;document.querySelectorAll('.block h1,.block h2,.block p,.block .web').forEach(x=>w=Math.max(w,x.scrollWidth-x.clientWidth));return [Math.round((y?y.getBoundingClientRect().top:1270)-e.bottom),Math.round(e.top-80),w]});if(o[0]<12||o[1]<0||o[2]>2)console.log('OVERLAP',l,n+1,o);
  await p.screenshot({path:`${out}/karussell-${n+1}.jpg`,type:'jpeg',quality:93});}
 await p.setViewportSize({width:1080,height:1920});
 const v=async(h,f)=>{await p.setContent(`<html lang="${l}"><style>${css}html,body{background:transparent}</style><div class="v">${h}</div></html>`);await p.evaluate(()=>document.fonts.ready);const w=await p.evaluate(()=>Math.max(...[...document.querySelectorAll('.card,.pill')].map(x=>Math.max(x.scrollWidth-x.clientWidth,x.getBoundingClientRect().right-1000))));if(w>0)console.log('OVERLAP',l,f,w);await p.screenshot({path:`${K}/${l}-${f}.png`,omitBackground:true})};
 const card=(top,px,x)=>`<div class="card d" style="top:${top}px;font-size:${px}px">${x}<div class="web${x?'':' solo'}">trainingsraummieten.at</div></div>`;
 // texte: [[von, bis, Text, Schriftgroesse], ...] in Sekunden; ohne texte gelten hook (0 bis 2.2) und schluss (5 bis 7). Dazwischen nur die Webadresse.
 const Y=J.schild_oben||1000;const X=t.texte||[[0,2.2,t.hook,t.hook_px||62],[5,7,t.schluss,t.schluss_px||76]];
 await v(card(J.web_oben||Y,10,''),'u');for(let i=0;i<X.length;i++)await v(card(Y,X[i][3]||72,X[i][2]),'t'+i);
}await b.close()})();
