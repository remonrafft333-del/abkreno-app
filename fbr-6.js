// 🎞 ريلز التجميعات لصفحة الفيس (إيران والنفط، العملات، الأسهم والتكنولوجيا، الكريبتو، حصاد الأسبوع). البيانات في window.JOB
(()=>{const BASE='https://remonrafft333-del.github.io/abkreno-app/',J=window.JOB,W=1080,H=1920,FPS=30,O='#ff8a1f',R='#ff5b45',G='#3ddc97';
const C=v=>Math.max(0,Math.min(1,v)),P=(t,a,d)=>C((t-a)/d),oE=v=>v>=1?1:1-2**(-10*v),iE=v=>v<=0?0:2**(10*v-10),L=(a,b,k)=>a+(b-a)*k;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;let x=cv.getContext('2d',{alpha:false});
const IT=J.items,N=IT.length,T0=2.1,DD=2.5,E0=T0+DD*N,rows=(J.rows||[]).slice(0,3),DUR=E0+(N===5?2.8:3.2),at=i=>T0+i*DD;
const font=(s,w)=>`${w} ${s}px AX`,hasAr=s=>/[\u0600-\u06ff]/.test(s);
// كتابة سطر: بيصغر لوحده لو أعرض من المساحة
const tx=(s,X,Y,{s:sz=50,w=900,c='#fff',a='right',m=920,ltr}={})=>{s=String(s);x.direction=ltr||!hasAr(s)?'ltr':'rtl';x.textAlign=a;x.textBaseline='alphabetic';x.font=font(sz,w);const k=x.measureText(s).width;if(k>m){sz=sz*m/k;x.font=font(sz,w)}x.fillStyle=c;x.fillText(s,X,Y);return Math.min(k,m)};
const fitS=(s,sz,w,m)=>{x.font=font(sz,w);const k=x.measureText(s).width;return k>m?sz*m/k:sz};
const al=(a,f)=>{if(a<=0)return;const o=x.globalAlpha;x.globalAlpha=o*C(a);f();x.globalAlpha=o};
const tr=(X,Y,dx,dy,s,f)=>{x.save();x.translate(X+dx,Y+dy);x.scale(s,s);x.translate(-X,-Y);f();x.restore()};
const slam=(t,a,X,Y,f,d=.32)=>{const p=P(t,a,d);al(p*4,()=>tr(X,Y,0,0,L(2.1,1,oE(p)),f))},rise=(t,a,f,d=.42,y=60)=>{const q=P(t,a,d);al(q*3,()=>{x.save();x.translate(0,y*(1-oE(q)));f();x.restore()})},side=(t,a,f,w=260,d=.42)=>{const q=P(t,a,d);al(q*4,()=>{x.save();x.translate(w*(1-oE(q)),0);f();x.restore()})};
const IM={};const load=n=>IM[n]?0:new Promise(y=>{const i=new Image;i.crossOrigin='anonymous';i.onload=()=>{IM[n]=prep(i);y()};i.onerror=()=>{IM[n]=prep(null);y()};i.src=BASE+'nw/'+n+'.jpg'});
// كل صورة بتتحضر مرة واحدة: نسخة كاملة ونسخة بنص شاشة، ونسخة مهزوزة للحركة السريعة
const prep=i=>{const mk=(h,fl)=>{const c=document.createElement('canvas');c.width=W;c.height=h;const g=c.getContext('2d');
  if(i){const s=Math.max(W/i.width,h/i.height);g.filter='saturate(.82) contrast(1.08) brightness(.9)';g.imageSmoothingQuality='high';g.drawImage(i,(W-i.width*s)/2,(h-i.height*s)/2,i.width*s,i.height*s);g.filter='none'}
  else{const r=g.createRadialGradient(540,h*.42,0,540,h*.42,h*.75);r.addColorStop(0,'#b5560a');r.addColorStop(.5,'#4a2106');r.addColorStop(1,'#0d0a08');g.fillStyle=r;g.fillRect(0,0,W,h)}
  const b=document.createElement('canvas');b.width=27;b.height=Math.round(h/12);const q=b.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,0,0,b.width,b.height);return{c,b,h}};return{f:mk(H),t:mk(1060)}};
const btc=()=>{IM.BTC=prep(null);for(const k of['f','t']){const o=IM.BTC[k],g=o.c.getContext('2d');g.save();g.translate(540,k==='f'?900:520);g.rotate(.21);g.strokeStyle=g.fillStyle='rgba(255,160,70,.5)';const s=k==='f'?1:.95;g.scale(s,s);
  // علامة البيتكوين مرسومة
  g.lineWidth=92;g.lineJoin='round';g.beginPath();g.moveTo(-170,-290);g.lineTo(60,-290);g.bezierCurveTo(260,-290,260,-20,60,-20);g.lineTo(-90,-20);g.moveTo(60,-20);g.bezierCurveTo(300,-20,300,290,70,290);g.lineTo(-170,290);g.moveTo(-90,-290);g.lineTo(-90,290);g.moveTo(-40,-400);g.lineTo(-40,-300);g.moveTo(80,-400);g.lineTo(80,-300);g.moveTo(-40,300);g.lineTo(-40,400);g.moveTo(80,300);g.lineTo(80,400);
  g.globalAlpha=1;const c2=document.createElement('canvas');g.stroke();g.restore()}};
const photo=(n,full,s,dx,bl)=>{const o=(IM[n]||IM._)[full?'f':'t'],h=o.h;x.save();x.beginPath();x.rect(-W,0,3*W,h);x.clip();x.translate(540+dx,h*.5);x.scale(s,s);x.imageSmoothingQuality='low';x.drawImage(o.c,-540,-h/2,W,h);if(bl>.02){x.globalAlpha*=C(bl);x.drawImage(o.b,-540,-h/2,W,h)}x.restore()};
const grad=(h,S)=>{const g=x.createLinearGradient(0,0,0,h);for(const[k,c]of S)g.addColorStop(k,c);x.fillStyle=g;x.fillRect(-W,0,3*W,H)};
const shT=()=>grad(1062,[[0,'rgba(10,10,10,.74)'],[.47,'rgba(10,10,10,.26)'],[.69,'rgba(10,10,10,.35)'],[1,'#0a0a0a']]),shF=()=>grad(H,[[0,'rgba(10,8,6,.7)'],[.38,'rgba(10,8,6,.5)'],[1,'rgba(10,8,6,.84)']]);
const bg=()=>{x.fillStyle='#0a0a0a';x.fillRect(-W,0,3*W,H)};
// مشهد بيدخل ويخرج بحركة كاميرا، والصورة بتتهز في السرعة
const sc=(t,a,b,inn,out,dir,f)=>{if(t<a-.16||t>=b+.16)return;let X=0,s=1,o=1,v=0;if(t<a+.3){const p=oE(C((t-a+.16)/.46));v=1-p;if(inn==='whip')X=1150*dir*(1-p);else if(inn==='zoom'){s=L(.45,1,p);o=C((t-a+.16)/.12)}else if(inn==='push'){s=L(2.6,1,p);o=C((t-a+.16)/.14)}}
 if(t>b-.16){const p=iE(C((t-b+.16)/.32));v=Math.max(v,p);if(out==='whip')X=-1150*dir*p;else if(out==='zoom'){s=L(1,5,p);o=1-C((p-.35)/.6)}}
 x.save();x.beginPath();x.rect(0,0,W,H);x.clip();x.globalAlpha=o;x.translate(540+X,864);x.scale(s,s);x.translate(-540,-864);x.beginPath();x.rect(0,0,W,H);x.clip();f(v);x.restore()};
const sgn=(v,d=1)=>(v>0?'+':'−')+Math.abs(v).toFixed(d)+'%',cmp=v=>Number(v).toLocaleString('en-US');
const nf=(it,k)=>{const n=Math.abs(it.v*k),s=n>=10000?cmp(Math.round(n)):n.toFixed(it.d||0);return(it.v<0?'−':it.suf==='%'&&!it.c&&it.t==='a'?'+':'')+s+(it.suf||'')},col=it=>it.c?O:it.v<0?R:it.suf==='%'?G:O;
const lines=(l,X,Y,a,sz=62)=>l.slice(0,2).forEach((s,i)=>tx(s,X,Y+i*94,{s:sz,w:700,a,m:940}));
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;bg();let sx=0,sy=0;for(const h of[.38,...IT.map((_,i)=>at(i)+.42)]){const d=t-h;if(d>=0&&d<.4){const g=14*Math.exp(-d*11);sx+=g*Math.sin(d*90);sy+=g*Math.cos(d*75)}}x.save();x.translate(sx,sy);
 if(t<T0+.16)sc(t,-1,T0,'','whip',1,v=>{photo(J.img,1,1.15+t*.07,0,v*1.6);shF();
  const a=t<.02?1:0;if(a||t<.03){tx(J.h1,540,760,{s:112,a:'center',m:960});tx(J.h2,540,1000,{s:172,c:O,a:'center',m:960});return tx(J.h3,540,1215,{s:56,w:700,a:'center'})}
  tr(540,720,0,0,1+.06*Math.sin(Math.PI*P(t,.03,.35)),()=>tx(J.h1,540,760,{s:112,a:'center',m:960}));tr(540,940,0,0,1+.16*Math.sin(Math.PI*P(t,.36,.4)),()=>tx(J.h2,540,1000,{s:172,c:O,a:'center',m:960}));tx(J.h3,540,1215,{s:56,w:700,a:'center'})});
 IT.forEach((it,i)=>{const a=at(i);sc(t,a,a+DD,['whip','push','zoom'][i%3],['zoom','whip','whip'][i%3],i%2?-1:1,v=>{bg();const q=t-a;
  if(it.bars){side(t,a+.1,()=>tx(it.k,1000,385,{s:52,w:700,c:O}));side(t,a+.18,()=>tx(it.w,1000,510,{s:84}));const mx=Math.max(...it.bars.map(b=>Math.abs(b[1])));it.bars.slice(0,5).forEach((b,j)=>{const Y=690+j*168,c=b[1]>0?G:R;side(t,a+.3+j*.1,()=>{tx(b[0],1000,Y,{s:48,w:700,m:600});tx(sgn(b[1]),80,Y,{s:52,c,a:'left',ltr:1});const w=Math.max(14,920*Math.abs(b[1])/mx*oE(P(t,a+.45+j*.1,.9)));x.fillStyle=c;x.beginPath();x.roundRect(1000-w,Y+36,w,26,13);x.fill()},300)});return}
  const f=it.t==='b';photo(it.img,f,1.25-.07*q,q*(i%2?-14:14),v*1.7);f?shF():shT();
  if(it.n)al(P(t,a+.05,.1),()=>tr(260,600,0,0,L(3,1,oE(P(t,a+.02,.5))),()=>{x.font=font(620,900);x.direction='ltr';x.textAlign='left';x.lineWidth=7;x.strokeStyle=O;x.lineJoin='round';x.strokeText(it.n,70,790)}));
  if(it.b){const X=f?540:1000,A=f?'center':'right',n=it.b.length,sz=Math.min(104,...it.b.map(b=>fitS(b,104,900,f?960:920))),lh=sz*1.36,Y0=f?960-(n-1)*lh/2:1120;(f?rise:side)(t,a+.14,()=>tx(it.k,X,f?Y0-sz-70:960,{s:52,w:700,c:O,a:A}));it.b.forEach((b,j)=>{const Y=Y0+j*lh;slam(t,a+.3+j*.17,f?540:700,Y-30,()=>tx(b,X,Y,{s:sz,c:j===n-1&&n>1?O:'#fff',a:A,m:960}))});return}
  const X=f?540:1000,al2=f?'center':'right',by=f?983:1224,m=f?960:920;(f?rise:side)(t,a+.14,()=>tx(it.k,X,f?670:935,{s:52,w:700,c:O,a:al2}));
  if(it.w)slam(t,a+.34,f?540:700,by-90,()=>tx(it.w,X,by-60,{s:150,c:O,a:al2,m}));else{const k=Math.max(.02,oE(P(t,a+.36,.75))),sz=fitS(nf(it,1),330,900,m);al(P(t,a+.34,.08),()=>tr(f?540:760,by-110,0,0,L(1.5,1,oE(P(t,a+.36,.45))),()=>{x.font=font(sz,900);x.direction='ltr';x.textAlign=al2;x.fillStyle=col(it);x.fillText(nf(it,k),X,by+6)}))}
  rise(t,a+.7,()=>lines(it.l,X,f?1204:1400,al2),.4,50)})});
 if(t>E0-.16)sc(t,E0,99,'whip','',1,()=>{bg();const n=rows.length;if(n>1){slam(t,E0+.1,620,490,()=>tx(J.end,1000,520,{s:92}));rows.forEach((r,i)=>side(t,E0+.35+i*.15,()=>{const Y=640+i*180,c=r[1]==null?O:r[1]>0?G:R;x.fillStyle='rgba(255,255,255,.16)';x.fillRect(80,Y,920,2);const w=tx(r[0],1000,Y+112,{s:56,w:700,m:430});if(r[1]==null)tx(r[2],80,Y+114,{s:64,c,a:'left',ltr:1,m:420});else{tx(sgn(r[1]),80,Y+114,{s:64,c,a:'left',ltr:1});tx(r[2],1000-w-28,Y+108,{s:38,w:700,c:'#b8b1a8',ltr:1,m:220})}},(i%2?-1:1)*420));rise(t,E0+1,()=>tx(J.foot,1000,720+n*180,{s:42,w:700,c:'#b8b1a8'}))}
  else if(n){slam(t,E0+.1,540,680,()=>tx(J.end,540,700,{s:92,a:'center'}));slam(t,E0+.5,540,910,()=>tx(rows[0][2],540,990,{s:230,c:O,a:'center',ltr:1}));rise(t,E0+1,()=>tx(J.foot,540,1170,{s:42,w:700,c:'#b8b1a8',a:'center'}))}
  else{slam(t,E0+.1,540,760,()=>tx(J.end,540,790,{s:116,a:'center'}));rise(t,E0+1,()=>tx(J.foot,540,970,{s:60,w:700,c:O,a:'center'}))}
  rise(t,E0+1.2,()=>tx('تابع عبقرينو، كل يوم جديد',540,1470,{s:52,w:700,a:'center'}))});
 x.restore();
 const g=(920-12*(N-1))/N;for(let i=0;i<N;i++){const X=1000-(i+1)*g-i*12,k=P(t,at(i),DD);x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.roundRect(X,96,g,8,4);x.fill();if(k>0){x.fillStyle=O;x.beginPath();x.roundRect(X+g*(1-k),96,g*k,8,4);x.fill()}}
 tx('عبقرينو',1000,206,{s:52});x.font=font(34,700);const tw=x.measureText(J.tag).width+48;x.fillStyle=O;x.beginPath();x.roundRect(80,154,tw,64,14);x.fill();x.direction='rtl';x.textAlign='center';x.fillStyle='#140a02';x.fillText(J.tag,80+tw/2,198)}
const mux=()=>new Promise((y,n)=>{const s=document.createElement('script');s.src=BASE+'mux.js';s.onload=y;s.onerror=n;document.body.append(s)}),YLD=()=>new Promise(q=>{const c=new MessageChannel;c.port1.onmessage=q;c.port2.postMessage(0)});
const adts=u=>{const o=[];let i=0;while(i+7<u.length){if(u[i]!==255||(u[i+1]&240)!==240)break;const n=((u[i+3]&3)<<11)|(u[i+4]<<3)|(u[i+5]>>5),h=u[i+1]&1?7:9;o.push(u.subarray(i+h,i+n));i+=n}return o};
const render=async()=>{await mux();const A=adts(new Uint8Array(await(await fetch(BASE+'m_g'+J.m+'.aac')).arrayBuffer()));if(!A.length)throw Error('audio');let cfg;for(const c of['avc1.640028','avc1.4d0028']){const g={codec:c,width:W,height:H,bitrate:7e6,framerate:FPS,avc:{format:'avc'}};if((await VideoEncoder.isConfigSupported(g)).supported){cfg=g;break}}if(!cfg)throw Error('codec');
 const M=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H},audio:{codec:'aac',numberOfChannels:2,sampleRate:44100},fastStart:'in-memory'});let er=null;const E=new VideoEncoder({output:(c,m)=>M.addVideoChunk(c,m),error:e=>er=e});E.configure(cfg);
 for(let i=0,n=Math.round(DUR*FPS);i<n;i++){if(er)throw er;draw(i/FPS);const f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:33333});E.encode(f,{keyFrame:i%60===0});f.close();if(i%6===0)await YLD();while(E.encodeQueueSize>8)await new Promise(q=>{E.ondequeue=q})}
 await E.flush();E.close();const D=1024e6/44100;for(let i=0;i*D<DUR*1e6&&i<A.length;i++)M.addAudioChunkRaw(A[i],'key',Math.round(i*D),Math.round(D),i?undefined:{decoderConfig:{codec:'mp4a.40.2',numberOfChannels:2,sampleRate:44100,description:new Uint8Array([18,16])}});M.finalize();return new Blob([M.target.buffer],{type:'video/mp4'})};
(async()=>{const t0=performance.now();try{if(!(N===4||N===5&&IT[0].n))throw Error('items');
 await Promise.all([700,900].flatMap(w=>[['arabic','U+0600-06FF,U+200C-200E,U+2066-2069,U+FB50-FEFF'],['latin','U+0000-00FF,U+2000-200B,U+2010-206F,U+2212']].map(async([s,u])=>{const f=new FontFace('AX',`url(${BASE}ax_${s}-${w}.woff2)`,{weight:w,unicodeRange:u});await f.load();document.fonts.add(f)})));
 IM._=prep(null);btc();await Promise.all([J.img,...IT.map(i=>i.img)].filter(n=>n&&n!=='BTC').map(load));
 window.DRAW=t=>{draw(t);return cv.toDataURL('image/jpeg',.88)};if(J.still){window.DONE=1;return}
 const b=await render();window.OUT={b,m:{ms:Math.round(performance.now()-t0)}}}catch(e){window.OUT={m:{err:String(e.message||e).slice(0,200)}}}window.DONE=1})();
})();
