// تشغيل التطبيق: بيانات العميل من اللينك اللي البوت بعته، والسوق من محرك عبقرينو
(()=>{
const T=window.Telegram&&Telegram.WebApp,$=i=>document.getElementById(i);
try{if(T){T.ready();T.expand();T.setHeaderColor&&T.setHeaderColor('#0a0e17');T.setBackgroundColor&&T.setBackgroundColor('#0b0705');T.disableVerticalSwipes&&T.disableVerticalSwipes()}}catch(e){}
let m=location.hash.match(/^#u([A-Za-z0-9_-]+)/),raw=m&&m[1];
try{if(raw)sessionStorage.setItem('abk_u',raw);else raw=sessionStorage.getItem('abk_u')}catch(e){}
window.ME={};
try{if(raw){const b=atob(raw.replace(/-/g,'+').replace(/_/g,'/'));ME=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))))}}catch(e){ME={}}
try{const u=T&&T.initDataUnsafe&&T.initDataUnsafe.user;if(!ME.n&&u)ME.n=u.first_name}catch(e){}
// بيانات العميل من السيرفر، ولو البرنامج لسه مقفول عليه بيشوف شاشة «قريب». الأدمن داخل بلينكه زي ما هو
const U0=T&&T.initDataUnsafe||{},UID=U0.user&&U0.user.id,SP=String(U0.start_param||''),MK='abk_me_'+UID;let LOCK=0,MEP=0;
if(/^(am|m_[a-z0-9]{6,24})$/.test(SP)){window.AMW=1;window.AMF=1;if(SP[1]==='_')window.AML=SP.slice(2)}
window.DLK=!!SP||!raw;
if(T&&T.initData&&!ME.adm&&!window.SNAP)MEP=(async()=>{for(let i=0;i<2;i++)try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);let r;try{r=await(await fetch('https://n8n.3abkrenoelforex.com/webhook/abk-app-chat',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({i:T.initData,a:'hist',ax:'me'}),signal:c.signal})).json()}finally{clearTimeout(t)}
if(r&&r.ok&&r.me){Object.assign(ME,r.me);try{localStorage.setItem(MK,JSON.stringify(r.me))}catch(e){}return 1}if(r&&r.e==='soon'){LOCK=1;return 0}if(r&&r.e==='auth')return 0}catch(e){}return 0})();
if(MEP)try{Object.assign(ME,JSON.parse(localStorage.getItem(MK)||'{}'),{adm:0,ok:0})}catch(e){}
let adp=0;try{adp=window.ADRUN&&!window.AMW?ADRUN():0}catch(e){}
window.VER='12242300';if(!window.SNAP)fetch('v.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j.v&&j.v!==VER&&!location.search.includes('v='+j.v))Promise.resolve(adp).then(()=>location.replace(location.pathname+'?v='+j.v+location.hash))}).catch(()=>{});
const URL0=window.ENGINE||'https://n8n.3abkrenoelforex.com/webhook/abk-chart?mode=app';
window.LOAD=async l=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),l?20000:12000);try{const r=await fetch(URL0+(l?'&lite=1':''),{signal:c.signal,cache:'no-store'}),j=await r.json();return j&&j.ok&&j.s&&j.s.XAU?j:null}finally{clearTimeout(t)}};
const go=async()=>{$('splb').hidden=true;$('splt').textContent='بجيبلك السوق دلوقتي';let d=null;const slow=setTimeout(()=>{$('splt').textContent='النت بطيء شوية، ثواني وهيفتح'},6000);
// فتح سريع: لو في بيانات محفوظة قريبة والجديد اتأخر عن ثانية وربع، يفتح بيها ومكتوب «الأسعار بتتحدّث» لحد ما الجديد يوصل
let c=null;try{c=JSON.parse(localStorage.getItem('abk_sn')||'null');if(!c||window.SNAP||!c.d||!c.d.s||!c.d.s.XAU||Object.keys(c.d.s).length<10||!(Date.now()-c.t<432e5))c=null}catch(e){c=null}
const get=async()=>{for(let i=0;i<3;i++)try{const x=await LOAD();if(x){if(!window.SNAP)try{localStorage.setItem('abk_sn',JSON.stringify({t:Date.now(),d:x}))}catch(e){}return x}}catch(e){}return null};
if(c&&Date.now()-c.t<20000)d=c.d;else{const F=get();if(c){d=await Promise.race([F,new Promise(r=>setTimeout(()=>r(null),1250))]);if(!d){d=c.d;window.STALE=c.t;window.FRESH=F}}else d=await F}
clearTimeout(slow);
if(!d||Object.keys(d.s).length<10){$('splt').textContent='الأسعار مش بترد دلوقتي';$('splb').hidden=false;return}
window.DATA={off:d.off,s:d.s,q:window.Q,news:d.news,act:d.act||[],cal:d.cal||[],vids:d.vids||[],k21:d.k21,gram:d.gram};
if(MEP){await Promise.race([MEP,new Promise(r=>setTimeout(r,4500))]);if(LOCK){$('splt').textContent='البرنامج هيفتح قريب جدًا';const b=$('splb');b.textContent='افتح البوت';b.hidden=false;b.onclick=()=>{try{T.openTelegramLink('https://t.me/abkrenoAiBot')}catch(e){location.href='https://t.me/abkrenoAiBot'}};return}if(!ME.ok)try{Object.assign(ME,JSON.parse(localStorage.getItem(MK)||'{}'),{adm:0})}catch(e){}}
if(adp){const l=document.createElement('link');l.rel='preload';l.as='script';l.href='app-12242300.js';document.head.append(l);await adp}
const s=document.createElement('script');s.src='app-12242300.js';s.onerror=()=>{s.remove();$('splt').textContent='النت قطع والتطبيق بيحمّل';$('splb').hidden=false;$('splb').onclick=()=>location.reload()};s.onload=()=>{try{sessionStorage.removeItem('abk_rl')}catch(e){}window.SPLOK&&SPLOK();if(window.ADA&&window.adGo)setTimeout(()=>window.adGo(),500)};document.body.append(s)};
$('splb').onclick=go;go();
})();
