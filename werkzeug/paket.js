// Aufruf: node werkzeug/paket.js 2026-12-30   (liest <tag>/paket.json und <tag>/quellen/*.png)
const {chromium}=require('playwright');const fs=require('fs');const Q=__dirname;
const D=process.argv[2];const J=JSON.parse(fs.readFileSync(`${D}/paket.json`));const K=`${D}/quellen`;
const img=k=>'data:image/png;base64,'+fs.readFileSync(`${K}/${k}.png`).toString('base64');
const I={};for(const k in J.bilder)I[k]=img(k);
const H={};for(const l in J.sprachen){const f=`${K}/handy-${l}.png`;if(fs.existsSync(f))H[l]='data:image/png;base64,'+fs.readFileSync(f).toString('base64')}
const SYM={de:'Symbolbild, mit KI erstellt',en:'Illustrative image, made with AI',es:'Imagen ilustrativa creada con IA',pl:'Obraz stworzony przez AI'};
const drop=(id,h)=>`<svg height="${h}" viewBox="4 1 24 30" fill="none"><defs><linearGradient id="${id}" x1="16" y1="2.5" x2="16" y2="29.5" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8476f"/><stop offset=".5" stop-color="#fac9b8"/><stop offset="1" stop-color="#00a67e"/></linearGradient></defs><path d="M16 29.25C21.2 22.8 27.2 16.6 26.4 10.6C25.6 5.4 21.2 2.65 16 2.65C10.8 2.65 6.4 5.4 5.6 10.6C4.8 16.6 10.8 22.8 16 29.25Z" stroke="url(#${id})" stroke-width="2.2"/></svg>`;
const logo=i=>`<div class="logo">${drop('g'+i,46)}<span>beauty<b>space</b>booking</span></div>`;
const pill=t=>`<div class="pill">${drop('gp',72)}<span>beauty<b>space</b>booking.com</span></div>`;
const F=x=>'data:font/woff2;base64,'+fs.readFileSync(`${Q}/manrope-${x}-wght-normal.woff2`).toString('base64');
const G='linear-gradient(90deg,#e8476f,#fac9b8 50%,#00a67e)';
let css=`@font-face{font-family:M;font-weight:200 800;src:url(${F('latin-ext')}) format('woff2')}@font-face{font-family:M;font-weight:200 800;src:url(${F('latin')}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122}
*{box-sizing:border-box;margin:0}body{font-family:M;color:#1e1e1e}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;background:linear-gradient(160deg,#fbd3dc 0%,#fdeae3 38%,#fffaf6 62%,#cfeee4 100%);padding:88px 80px}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sh{position:absolute;inset:0}.c{position:relative;z-index:2}
h1{font-size:92px;line-height:1.04;letter-spacing:-.025em;font-weight:700;text-wrap:balance}h2{font-size:72px;line-height:1.08;letter-spacing:-.022em;font-weight:700;text-wrap:balance}
p{text-wrap:balance;font-size:42px;line-height:1.35;font-weight:500}.pink{color:#e8476f}
.logo{position:absolute;left:80px;bottom:84px;display:flex;gap:14px;align-items:center;font-size:38px;font-weight:600;letter-spacing:-.03em;z-index:3}.logo b{color:#e8476f;font-weight:600}
.sym{position:absolute;right:80px;bottom:90px;font-size:28px;font-weight:500;z-index:3}
.panel{position:absolute;left:0;right:0;bottom:0;background:#fff;padding:64px 80px 160px;z-index:2}
li{list-style:none;font-size:44px;font-weight:500;padding:22px 0;border-top:2px solid #e9dfe0}ul{padding:0;margin-top:36px}
.row{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;padding:44px 0;border-top:3px solid #1e1e1e}.row .l{font-size:46px;font-weight:700}.row .d{font-size:36px;font-weight:500;color:#555;margin-top:8px}.num{font-size:120px;line-height:.95;font-weight:700;letter-spacing:-.04em;white-space:nowrap;font-variant-numeric:tabular-nums}
.s:after{content:'';position:absolute;left:0;right:0;bottom:0;height:18px;background:${G};z-index:5}.pill{position:absolute;top:158px;left:50%;transform:translateX(-50%);display:flex;gap:16px;align-items:center;background:#fff;border-radius:60px;padding:16px 44px 16px 32px;font-size:58px;font-weight:700;letter-spacing:-.03em;white-space:nowrap}.pill b{color:#e8476f;font-weight:700}.v{width:1080px;height:1920px;position:relative}.vt{position:absolute;left:70px;right:70px;text-align:center;font-weight:700;letter-spacing:-.02em;line-height:1.14}`;

// Folientypen: cover{bild,h,sub} foto{bild,h,sub|liste} text{h,sub|liste|bloecke[[h,p]]} rechnung{h,ort,zeilen[[l,d,zahl]x2],fazit,quelle} ende{bild,h,sub}
css+='li{text-wrap:balance}';
const li=a=>`<ul style="margin-top:26px">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const slide=(f,i,l)=>{const lg=logo(i),sy=f.bild?`<div class="sym">${SYM[l]}</div>`:'';const pos=f.pos||'50% 60%';
 if(f.typ=='cover')return`<div class="c"><h1 style="font-size:${f.px||80}px">${f.h}</h1><h1 class="pink" style="font-size:56px;margin-top:22px">${f.sub||''}</h1><p style="font-size:44px;font-weight:700;margin-top:18px;border-top:3px solid #1e1e1e;padding-top:14px">beautyspacebooking.com</p></div><img class="ph" style="top:560px;height:790px;object-position:${f.pos||'50% 65%'}" src="${I[f.bild]}"><div class="sh" style="background:linear-gradient(#fffaf800 80%,#fffaf8f7 89%)"></div>${lg}${sy}`;
 if(f.typ=='foto')return`<img class="ph" style="height:850px;object-position:${pos}" src="${I[f.bild]}"><div class="panel" style="top:790px"><h2 style="font-size:60px">${f.h}</h2>${f.liste?li(f.liste):`<p style="margin-top:26px;font-size:38px">${f.sub||''}</p>`}</div>${lg}${sy}`;
 if(f.typ=='text')return`<div class="c" style="padding-top:90px"><h2 style="font-size:78px">${f.h}</h2>${f.sub?`<p style="margin-top:30px;font-size:46px">${f.sub}</p>`:''}${f.liste?li(f.liste).replace('26px','60px').replaceAll('<li>','<li style="font-size:52px;font-weight:600;padding:40px 0;line-height:1.25">'):''}${(f.bloecke||[]).map(b=>`<h2 class="pink" style="font-size:56px;margin-top:64px">${b[0]}</h2><p style="margin-top:16px;font-size:44px">${b[1]}</p>`).join('')}</div>${lg}`;
 if(f.typ=='rechnung')return`<div class="c" style="padding-top:90px"><h2>${f.h}</h2><p style="margin:16px 0 70px">${f.ort}</p>${f.zeilen.map((z,n)=>`<div class="row"><div><div class="l">${z[0]}</div><div class="d">${z[1]}</div></div><div class="num ${n?'':'pink'}">${z[2]}</div></div>`).join('')}<p style="border-top:3px solid #1e1e1e;padding-top:44px;font-size:48px;font-weight:600">${f.fazit}</p></div>${lg}<div class="sym">${f.quelle}</div>`;
 if(f.typ=='ende')return`<img class="ph" style="height:850px;object-position:${pos}" src="${I[f.bild]}"><div class="panel" style="top:770px"><h2 style="font-size:64px">${f.h}</h2><p style="margin-top:24px">${f.sub}</p><p class="pink" style="margin-top:14px;font-weight:700">beautyspacebooking.com/${l}</p></div>${lg}${sy}`;
 if(f.typ=='handy')return`<div class="c"><h2 style="font-size:72px">${f.h}</h2><p style="margin-top:18px;font-size:44px">${f.sub}</p><p class="pink" style="margin-top:10px;font-weight:700">${f.adresse||'beautyspacebooking.com/'+l}</p></div><img src="${H[l]}" style="position:absolute;left:190px;width:700px;top:410px;height:750px;object-fit:cover;object-position:50% 0;border-radius:44px;border:10px solid #1e1e1e;z-index:2">${lg}`;
 throw Error('Folientyp '+f.typ)};
(async()=>{const b=await chromium.launch();await Promise.all(Object.entries(J.sprachen).map(async([l,t])=>{
 const out=`${D}/${l}`;fs.mkdirSync(out,{recursive:true});const p=await b.newPage({viewport:{width:1080,height:1350}});
 for(let n=0;n<t.folien.length;n++){await p.setContent(`<html lang="${l}"><style>${css}</style><div class="s">${slide(t.folien[n],n,l)}</div></html>`);await p.evaluate(()=>document.fonts.ready);
  const o=await p.evaluate(()=>{const e=document.querySelector('.panel')||document.querySelector('.c');const c=!document.querySelector('.panel')&&document.querySelector('.ph');const lg=c?560:(t0=>t0)(document.querySelector('img[style*="top:410px"]')?410:document.querySelector('.logo').getBoundingClientRect().top);let m=0;e.querySelectorAll('h1,h2,p,li').forEach(x=>m=Math.max(m,x.getBoundingClientRect().bottom));return Math.round(lg-m)});if(o<20)console.log('OVERLAP',l,n+1,o);
  await p.screenshot({path:`${out}/karussell-${n+1}.jpg`,type:'jpeg',quality:93});}
 await p.setViewportSize({width:1080,height:1920});
 const v=async(h,f)=>{await p.setContent(`<html lang="${l}"><style>${css}html,body{background:transparent}</style><div class="v">${h}</div></html>`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${K}/${l}-${f}.png`,omitBackground:true})};
 const card=async(x,f,bg)=>{for(let px=70;;px-=2){await p.setContent(`<html lang="${l}"><style>${css}html,body{background:transparent}.k{position:absolute;left:130px;right:130px;bottom:420px;background:#e8476f;color:#fff;border-radius:28px;text-align:center;padding:22px 24px 24px;font-weight:800;letter-spacing:-.02em}.k .u{font-size:52px;line-height:1.1;border-top:3px solid #ffffffb0;margin-top:18px;padding-top:16px}</style>${bg?`<div style="position:absolute;inset:0;background:linear-gradient(160deg,#fbd3dc 0%,#fdeae3 38%,#fffaf6 62%,#cfeee4 100%)"></div><img src="${H[l]}" style="position:absolute;left:210px;width:660px;top:270px;height:900px;object-fit:cover;object-position:50% 0;border-radius:44px;border:10px solid #1e1e1e">`:''}<div class="k"><div style="font-size:${px}px;line-height:1.1"><span id="h">${x}</span></div><div class="u">beautyspacebooking.com</div></div></html>`);await p.evaluate(()=>document.fonts.ready);
  const n=await p.evaluate(()=>Math.round(document.querySelector('#h').parentNode.getBoundingClientRect().height/parseFloat(getComputedStyle(document.querySelector('#h').parentNode).lineHeight)));if(n<=2)break;if(px<54){console.log('ZU LANG',l,f,x);break}}
  await p.screenshot({path:`${K}/${l}-${f}.png`,omitBackground:true})};
 await card(t.hook,'a');await card(t.schluss,'b',J.schluss_handy);
}));await b.close()})();
