// تشغيل التطبيق: بيانات العميل من اللينك اللي البوت بعته، والسوق من محرك عبقرينو
(()=>{
const T=window.Telegram&&Telegram.WebApp,$=i=>document.getElementById(i);
try{if(T){T.ready();T.expand();T.setHeaderColor&&T.setHeaderColor('#0a0e17');T.setBackgroundColor&&T.setBackgroundColor('#0b0705');T.disableVerticalSwipes&&T.disableVerticalSwipes()}}catch(e){}
let m=location.hash.match(/^#u([A-Za-z0-9_-]+)/),raw=m&&m[1];
try{if(raw)sessionStorage.setItem('abk_u',raw);else raw=sessionStorage.getItem('abk_u')}catch(e){}
window.ME={};
try{if(raw){const b=atob(raw.replace(/-/g,'+').replace(/_/g,'/'));ME=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))))}}catch(e){ME={}}
try{const u=T&&T.initDataUnsafe&&T.initDataUnsafe.user;if(!ME.n&&u)ME.n=u.first_name}catch(e){}
let adp=0;try{adp=window.ADRUN?ADRUN():0}catch(e){}
window.VER='12230207';if(!window.SNAP)fetch('v.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j.v&&j.v!==VER&&!location.search.includes('v='+j.v))Promise.resolve(adp).then(()=>location.replace(location.pathname+'?v='+j.v+location.hash))}).catch(()=>{});
const URL0=window.ENGINE||'https://n8n.3abkrenoelforex.com/webhook/abk-chart?mode=app';
window.LOAD=async l=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(URL0+(l?'&lite=1':''),{signal:c.signal,cache:'no-store'}),j=await r.json();return j&&j.ok&&j.s&&j.s.XAU?j:null}finally{clearTimeout(t)}};
const go=async()=>{$('splb').hidden=true;$('splt').textContent='بجيبلك السوق دلوقتي';let d=null;for(let i=0;i<2&&!d;i++)try{d=await LOAD()}catch(e){}
if(!d||Object.keys(d.s).length<10){$('splt').textContent='الأسعار مش بترد دلوقتي';$('splb').hidden=false;return}
window.DATA={off:d.off,s:d.s,q:window.Q,news:d.news,act:d.act||[],cal:d.cal||[],vids:d.vids||[],k21:d.k21,gram:d.gram};
if(adp){const l=document.createElement('link');l.rel='preload';l.as='script';l.href='app.js?12230207';document.head.append(l);await adp}
const s=document.createElement('script');s.src='app.js?12230207';s.onload=()=>{$('spl').classList.add('off');setTimeout(()=>$('spl').remove(),400);if(window.ADA&&window.adGo)setTimeout(()=>window.adGo(),500)};document.body.append(s)};
$('splb').onclick=go;go();
})();
