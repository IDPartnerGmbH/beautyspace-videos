// node werkzeug/handy.js <tag> <pfad> [breite hoehe] : echte Handy-Ansicht der Webseite je Sprache -> <tag>/quellen/handy-<l>.png (ohne Konto, nur notwendige Cookies)
const {chromium}=require('playwright');const [,,D,P,B=390,H=693.34]=process.argv;
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});await Promise.all(['de','en','es','pl'].map(async l=>{
 const c=await b.newContext({viewport:{width:+B,height:Math.round(+H)},deviceScaleFactor:3,isMobile:true,hasTouch:true});const p=await c.newPage();
 if(l=='de')p.on('request',r=>{if(r.resourceType()=='media'||/\.(mp3|m4a|ogg|opus|aac|wav)/.test(r.url()))console.log('TON',r.url())});
 const g=await p.goto(`https://beautyspacebooking.com/${l}/${P}`,{waitUntil:'load',timeout:60000});if(!g.ok()){console.log('SEITE NICHT ERREICHBAR',l,g.status());process.exit(1)}await p.waitForTimeout(2500);
 const k=p.getByRole('button',{name:/^(Nur notwendige|Necessary only|Solo necesarias|Tylko niezbędne)$/});if(await k.count())await k.first().click();
 await p.waitForTimeout(1200);
 // Zeilen, die das Schild nur halb verdecken wuerde (1210 bis 1500 px), ausblenden: keine halben Buchstaben
 if(P!='music')await p.evaluate(()=>{const f=innerWidth/1080,T=1205*f,U=1505*f;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const r=document.createRange(),h=[];while(w.nextNode()){if(!w.currentNode.data.trim())continue;r.selectNodeContents(w.currentNode);const b=r.getBoundingClientRect();if(b.height&&b.bottom>T-6&&b.top<U+6)h.push(w.currentNode.parentElement)}for(const e of document.querySelectorAll('svg,input,select')){const b=e.getBoundingClientRect();if(b.height&&b.height<80&&b.bottom>T-6&&b.top<U+6)h.push(e)}h.forEach(e=>e.style.setProperty('visibility','hidden','important'))});
 await p.screenshot({path:`${D}/quellen/handy-${l}.png`});
 if(P=='music'){const n={de:'Ruhig',en:'Calm',es:'Tranquila',pl:'Spokojna'}[l];const t=p.getByRole('button',{name:new RegExp(n)}).first();const r=await t.boundingBox();const st=await p.addStyleTag({content:'header{visibility:hidden!important}'});await p.waitForTimeout(300);await p.screenshot({path:`${D}/quellen/handy-${l}-karte.png`,clip:{x:0,y:70,width:+B,height:Math.round(r.y+r.height+12-70)}});await st.evaluate(e=>e.remove());require('fs').writeFileSync(`${D}/quellen/handy-${l}.json`,JSON.stringify({x:r.x+r.width/2,y:r.y+r.height/2,w:r.width}));await t.click();await p.waitForTimeout(3000);await p.screenshot({path:`${D}/quellen/handy-${l}-an.png`})}
}));await b.close()})();
