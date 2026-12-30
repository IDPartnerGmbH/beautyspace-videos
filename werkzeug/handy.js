// node werkzeug/handy.js <tag> <pfad> [breite hoehe] : echte Handy-Ansicht der Webseite je Sprache -> <tag>/quellen/handy-<l>.png (ohne Konto, nur notwendige Cookies)
const {chromium}=require('playwright');const [,,D,P,B=390,H=560]=process.argv;
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});await Promise.all(['de','en','es','pl'].map(async l=>{
 const c=await b.newContext({viewport:{width:+B,height:+H},deviceScaleFactor:3,isMobile:true,hasTouch:true});const p=await c.newPage();
 if(l=='de')p.on('request',r=>{if(r.resourceType()=='media'||/\.(mp3|m4a|ogg|opus|aac|wav)/.test(r.url()))console.log('TON',r.url())});
 await p.goto(`https://beautyspacebooking.com/${l}/${P}`,{waitUntil:'load',timeout:60000});await p.waitForTimeout(2500);
 const k=p.getByRole('button',{name:/^(Nur notwendige|Necessary only|Solo necesarias|Tylko niezbędne)$/});if(await k.count())await k.first().click();
 await p.waitForTimeout(1200);await p.screenshot({path:`${D}/quellen/handy-${l}.png`});
 if(l=='de'&&P=='music'){console.log((await p.getByRole('button').evaluateAll(x=>x.map(e=>e.getAttribute('aria-label')||e.innerText))).join(' | '));const s=p.getByRole('button',{name:/Ruhig/});if(await s.count()){await s.first().click();await p.waitForTimeout(4000)}}
}));await b.close()})();
