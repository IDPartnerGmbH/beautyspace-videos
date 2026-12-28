const {chromium}=require('playwright');const fs=require('fs');const Q=__dirname;
const img=k=>'data:image/png;base64,'+fs.readFileSync(`${Q}/${k}.png`).toString('base64');
const I={k1:img('k1'),k3:img('k3'),k4:img('k4'),k6:img('k6')};
const T={
de:{url:'beautyspacebooking.com/de',v1:'„Arbeite doch<br>einfach daheim.“',v2:'Zeit für einen<br>eigenen Platz.',
 s1:['Eigener Salon oder gemieteter Platz?','Rechnen wir mal.'],
 s2:['Eigener Salon: Du zahlst, bevor die erste Kundin kommt.',['Kaution','Umbau und Einrichtung','Miete, auch wenn der Kalender leer ist']],
 s3:['Gemieteter Platz: Du zahlst für die Zeit, die du buchst.','Je nach Angebot pro Stunde, Tag, Woche oder Monat.'],
 s4:['Ein echtes Beispiel','Maniküreplatz, Köln Altstadt','2 Tage pro Woche','8 Tage × 80 €','640 €','Ganzer Monat','Monatsmiete','720 €','Ab 10 Miettagen im Monat ist die Monatsmiete günstiger.','Preise laut Inserat, Stand 28.12.2026'],
 s5:['Was passt zu dir?','Gemieteter Platz','Du startest gerade, baust deinen Kundenstamm auf oder arbeitest in Teilzeit.','Eigener Salon','Du hast viele Stammkundinnen, Kapital und willst ein Team führen.'],
 s6:['Dein Können hast du schon. Jetzt fehlt nur der Platz.','In welcher Stadt suchst du?'],sym:'Symbolbild, mit KI erstellt'},
en:{url:'beautyspacebooking.com/en',v1:'“Why don’t you just<br>work from home?”',v2:'Time for a space<br>of your own.',
 s1:['Your own salon or a rented space?','Let’s do the maths.'],
 s2:['Your own salon: you pay before the first client walks in.',['Deposit','Renovation and furniture','Rent, even when your calendar is empty']],
 s3:['A rented space: you pay for the time you book.','By the hour, day, week or month, depending on the listing.'],
 s4:['A real example','Treatment room, Berlin-Wilmersdorf','2 days a week','8 days × €110','€880','Full month','Monthly rent','€1,100','From 11 days a month, the monthly rent is cheaper.','Prices as listed on 28 Dec 2026'],
 s5:['Which one fits you?','Rented space','You’re just starting out, building your client base or working part-time.','Your own salon','You have plenty of regulars, the capital, and want to lead a team.'],
 s6:['You’ve got the skills. Now find the space.','Which city are you looking in?'],sym:'Illustrative image, made with AI'},
es:{url:'beautyspacebooking.com/es',v1:'«¿Y por qué no<br>trabajas en casa?»',v2:'Es hora de tener<br>tu propio espacio.',
 s1:['¿Salón propio o espacio alquilado?','Hagamos cuentas.'],
 s2:['Salón propio: pagas antes de que entre la primera clienta.',['Fianza','Reforma y mobiliario','Alquiler, aunque la agenda esté vacía']],
 s3:['Espacio alquilado: pagas por el tiempo que reservas.','Por horas, días, semanas o meses, según el anuncio.'],
 s4:['Un ejemplo real','Puesto de manicura, Barcelona','2 días por semana','8 días × 40 €','320 €','Mes completo','Alquiler mensual','360 €','A partir de 10 días al mes, sale mejor el alquiler mensual.','Precios según el anuncio, 28/12/2026'],
 s5:['¿Qué encaja contigo?','Espacio alquilado','Estás empezando, creando tu clientela o trabajas a tiempo parcial.','Salón propio','Tienes muchas clientas fijas, capital y quieres dirigir un equipo.'],
 s6:['El talento ya lo tienes. Ahora te falta el espacio.','¿En qué ciudad buscas?'],sym:'Imagen ilustrativa creada con IA'},
pl:{url:'beautyspacebooking.com/pl',v1:'„A nie możesz po prostu<br>pracować w domu?”',v2:'Czas na własne<br>miejsce pracy.',
 s1:['Własny salon czy wynajęte stanowisko?','Policzmy to.'],
 s2:['Własny salon: płacisz, zanim przyjdzie pierwsza klientka.',['Kaucja','Remont i wyposażenie','Czynsz, nawet gdy kalendarz jest pusty']],
 s3:['Wynajęte stanowisko: płacisz za czas, który rezerwujesz.','Na godziny, dni, tygodnie lub miesiące, zależnie od oferty.'],
 s4:['Prawdziwy przykład','Stanowisko rzęsy i brwi, Warszawa','2 dni w tygodniu','8 dni × 200 zł','1600 zł','Cały miesiąc','Najem miesięczny','1800 zł','Od 10 dni w miesiącu bardziej opłaca się najem miesięczny.','Ceny z ogłoszenia, stan na 28.12.2026'],
 s5:['Co pasuje do Ciebie?','Wynajęte stanowisko','Dopiero zaczynasz, budujesz bazę klientek albo pracujesz na część etatu.','Własny salon','Masz wiele stałych klientek, kapitał i chcesz prowadzić zespół.'],
 s6:['Talent już masz. Teraz znajdź miejsce.','W jakim mieście szukasz?'],sym:'Zdjęcie ilustracyjne stworzone przez AI'}};
const drop=(id,h)=>`<svg height="${h}" viewBox="4 1 24 30" fill="none"><defs><linearGradient id="${id}" x1="16" y1="2.5" x2="16" y2="29.5" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8476f"/><stop offset=".5" stop-color="#fac9b8"/><stop offset="1" stop-color="#00a67e"/></linearGradient></defs><path d="M16 29.25C21.2 22.8 27.2 16.6 26.4 10.6C25.6 5.4 21.2 2.65 16 2.65C10.8 2.65 6.4 5.4 5.6 10.6C4.8 16.6 10.8 22.8 16 29.25Z" stroke="url(#${id})" stroke-width="2.2"/></svg>`;
const logo=i=>`<div class="logo">${drop('g'+i,46)}<span>beauty<b>space</b>booking</span></div>`;
const pill=t=>`<div class="pill">${drop('gp',72)}<span>beauty<b>space</b>booking.com</span></div>`;
const F=x=>'data:font/woff2;base64,'+fs.readFileSync(`${Q}/manrope-${x}-wght-normal.woff2`).toString('base64');
const G='linear-gradient(90deg,#e8476f,#fac9b8 50%,#00a67e)';
const css=`@font-face{font-family:M;font-weight:200 800;src:url(${F('latin-ext')}) format('woff2')}@font-face{font-family:M;font-weight:200 800;src:url(${F('latin')}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122}
*{box-sizing:border-box;margin:0}body{font-family:M;color:#1e1e1e}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;background:linear-gradient(160deg,#fbd3dc 0%,#fdeae3 38%,#fffaf6 62%,#cfeee4 100%);padding:88px 80px}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sh{position:absolute;inset:0}.c{position:relative;z-index:2}
h1{font-size:92px;line-height:1.04;letter-spacing:-.025em;font-weight:700;text-wrap:balance}h2{font-size:72px;line-height:1.08;letter-spacing:-.022em;font-weight:700;text-wrap:balance}
p{text-wrap:balance;font-size:42px;line-height:1.35;font-weight:500}.pink{color:#e8476f}
.logo{position:absolute;left:80px;bottom:64px;display:flex;gap:14px;align-items:center;font-size:40px;font-weight:600;letter-spacing:-.03em;z-index:3}.logo b{color:#e8476f;font-weight:600}
.sym{position:absolute;right:80px;bottom:72px;font-size:24px;font-weight:500;z-index:3}
.panel{position:absolute;left:0;right:0;bottom:0;background:#fff;padding:64px 80px 160px;z-index:2}
li{list-style:none;font-size:44px;font-weight:500;padding:22px 0;border-top:2px solid #e9dfe0}ul{padding:0;margin-top:36px}
.row{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;padding:44px 0;border-top:3px solid #1e1e1e}.row .l{font-size:46px;font-weight:700}.row .d{font-size:36px;font-weight:500;color:#555;margin-top:8px}.num{font-size:120px;line-height:.95;font-weight:700;letter-spacing:-.04em;white-space:nowrap;font-variant-numeric:tabular-nums}
.s:after{content:'';position:absolute;left:0;right:0;bottom:0;height:18px;background:${G};z-index:5}.pill{position:absolute;top:158px;left:50%;transform:translateX(-50%);display:flex;gap:16px;align-items:center;background:#fff;border-radius:60px;padding:16px 44px 16px 32px;font-size:58px;font-weight:700;letter-spacing:-.03em;white-space:nowrap}.pill b{color:#e8476f;font-weight:700}.v{width:1080px;height:1920px;position:relative}.vt{position:absolute;left:70px;right:70px;text-align:center;font-weight:700;letter-spacing:-.02em;line-height:1.14}`;
const slides=(t)=>[
`<img class="ph" src="${I.k1}"><div class="sh" style="background:linear-gradient(#fffaf8 0,#fffaf8ee 26%,#fffaf800 38%,#fffaf800 82%,#fffaf8f2 94%)"></div><div class="c"><h1 style="${t.url.endsWith("pl")?"font-size:82px":""}">${t.s1[0]}</h1><h1 class="pink" style="font-size:64px;margin-top:26px">${t.s1[1]}</h1></div>${logo(1)}<div class="sym">${t.sym}</div>`,
`<img class="ph" style="height:700px;object-position:50% 78%" src="${I.k3}"><div class="panel" style="top:640px"><h2 style="font-size:60px">${t.s2[0]}</h2><ul style="margin-top:26px">${t.s2[1].map(x=>`<li style="padding:17px 0">${x}</li>`).join('')}</ul></div>${logo(2)}<div class="sym">${t.sym}</div>`,
`<img class="ph" style="height:850px;object-position:50% 85%" src="${I.k4}"><div class="panel" style="top:790px"><h2 style="font-size:60px">${t.s3[0]}</h2><p style="margin-top:26px;font-size:38px">${t.s3[1]}</p></div>${logo(3)}<div class="sym">${t.sym}</div>`,
`<div class="c" style="padding-top:90px"><h2>${t.s4[0]}</h2><p style="margin:16px 0 70px">${t.s4[1]}</p><div class="row"><div><div class="l">${t.s4[2]}</div><div class="d">${t.s4[3]}</div></div><div class="num pink">${t.s4[4]}</div></div><div class="row"><div><div class="l">${t.s4[5]}</div><div class="d">${t.s4[6]}</div></div><div class="num">${t.s4[7]}</div></div><p style="border-top:3px solid #1e1e1e;padding-top:44px;font-size:48px;font-weight:600">${t.s4[8]}</p></div>${logo(4)}<div class="sym">${t.s4[9]}</div>`,
`<div class="c" style="padding-top:110px"><h2 style="font-size:84px;margin-bottom:90px">${t.s5[0]}</h2><h2 class="pink" style="font-size:58px">${t.s5[1]}</h2><p style="margin:20px 0 80px;font-size:46px">${t.s5[2]}</p><div style="border-top:3px solid #1e1e1e;padding-top:70px"><h2 style="font-size:58px;color:#1e1e1e">${t.s5[3]}</h2><p style="margin-top:20px;font-size:46px">${t.s5[4]}</p></div></div>${logo(5)}`,
`<img class="ph" style="height:850px;object-position:50% 60%" src="${I.k6}"><div class="panel" style="top:770px"><h2 style="font-size:64px">${t.s6[0]}</h2><p style="margin-top:24px">${t.s6[1]}</p><p class="pink" style="margin-top:14px;font-weight:700">${t.url}</p></div>${logo(6)}<div class="sym">${t.sym}</div>`];
(async()=>{const b=await chromium.launch();await Promise.all(Object.entries(T).map(async([l,t])=>{
 const out=`${Q}/../${l}`;fs.mkdirSync(out,{recursive:true});const p=await b.newPage({viewport:{width:1080,height:1350}});
 const S=slides(t);for(let n=0;n<6;n++){await p.setContent(`<html lang="${l}"><style>${css}</style><div class="s">${S[n]}</div></html>`);await p.evaluate(()=>document.fonts.ready);
  const o=await p.evaluate(()=>{const e=document.querySelector('.panel')||document.querySelector('.c');const lg=document.querySelector('.logo').getBoundingClientRect().top;let m=0;e.querySelectorAll('h1,h2,p,li').forEach(x=>m=Math.max(m,x.getBoundingClientRect().bottom));return Math.round(lg-m)});if(o<20)console.log('OVERLAP',l,n+1,o);
  await p.screenshot({path:`${out}/karussell-${n+1}.jpg`,type:'jpeg',quality:93});}
 await p.setViewportSize({width:1080,height:1920});
 const v=async(h,f)=>{await p.setContent(`<html lang="${l}"><style>${css}html,body{background:transparent}</style><div class="v">${h}</div></html>`);await p.screenshot({path:`${Q}/${l}-${f}.png`,omitBackground:true})};
 await v(pill(t),'u');
 await v(`<div class="vt" style="top:300px;left:90px;right:90px;background:#e8476f;color:#fff;border-radius:28px;padding:32px 16px 38px;font-size:70px">${t.v1}</div>`,'a');
 await v(`<div class="vt" style="top:1240px;left:90px;right:90px;background:#e8476f;color:#fff;border-radius:28px;padding:44px 24px 52px;font-size:84px">${t.v2}</div>`,'b');
}));await b.close()})();
