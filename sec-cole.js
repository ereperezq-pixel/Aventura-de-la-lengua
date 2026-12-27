/* Animación de entrada al Corral Matemático (v3.6.0): los pollitos corren al Cole del Corral.
   Dibujada en canvas con las imágenes cole-*.webp / cole-bg.jpg. Se reproduce al pulsar "El Corral Matemático" (con botón Saltar). */
(function () {
  const st = document.createElement('style'); st.textContent = '#cl-ov{position:fixed;inset:0;z-index:99999;background:rgba(30,10,0,.92);display:flex;align-items:center;justify-content:center;padding:8px}#cl-ov *{box-sizing:border-box;font-family:inherit}\n\n#cl-stage{width:100%;max-width:500px;aspect-ratio:5/6;max-height:96vh;margin:auto;position:relative;overflow:hidden;border-radius:26px;border:4px solid #F6B6A9;background:#000;box-shadow:0 10px 30px rgba(0,0,0,.15)}\n#cl-cv{position:absolute;inset:0;width:100%;height:100%;display:block}\n#cl-ov .bar{position:absolute;left:0;right:0;background:#1E293B;z-index:4;height:0}\n#cl-bt{top:0;display:flex;align-items:center;justify-content:space-between;padding:0 12px;overflow:hidden}#cl-bb{bottom:0}\n#cl-clock{color:#FDE047;font-weight:700;font-size:1.05rem;letter-spacing:1px}#cl-clock.rush{color:#F87171}\n#cl-skip{border:none;background:#fff;color:#A81717;font-weight:700;border-radius:12px;padding:3px 10px;font-size:.8rem;cursor:pointer}\n#cl-lines{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,transparent 0 14px,rgba(255,255,255,.55) 14px 16px,transparent 16px 33px,rgba(255,255,255,.35) 33px 34px,transparent 34px 51px)}\n#cl-vig{position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(ellipse at center,transparent 58%,rgba(60,20,0,.34) 100%)}\n#cl-title{position:absolute;left:0;right:0;top:9.5%;z-index:5;text-align:center;pointer-events:none;opacity:0}\n#cl-title .t1{font-size:1.75rem;font-weight:700;color:#fff;line-height:1.05;-webkit-text-stroke:7px #A81717;paint-order:stroke fill;text-shadow:0 6px 0 rgba(0,0,0,.25)}\n#cl-title .t2{margin-top:12px;font-size:2.1rem;display:flex;justify-content:center;gap:12px}\n#cl-title .t2 span{display:inline-block;background:#fff;border:4px solid #F6B6A9;border-radius:16px;width:54px;height:54px;line-height:48px;font-size:1.8rem;font-weight:700;color:#D92727}\n'; document.head.appendChild(st);
  const box = document.createElement('div'); box.innerHTML = '<div id="cl-ov" style="display:none"><div id="cl-stage"><div id="cl-load" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#FDE047;font-size:1.3rem;font-weight:700">🐥 Cargando…</div><canvas id="cl-cv"></canvas><div id="cl-lines"></div><div id="cl-vig"></div><div class="bar" id="cl-bt"><span id="cl-clock">⏰ 8:55</span><button id="cl-skip">Saltar ⏭️</button></div><div class="bar" id="cl-bb"></div><div id="cl-title"><div class="t1">¡A aprender<br>matemáticas!</div><div class="t2"><span>+</span><span>−</span><span>×</span><span>÷</span></div></div></div></div>'; document.body.appendChild(box.firstChild);
  const ov = document.getElementById('cl-ov');
  const SIEMPRE = false;   // true: sale cada vez; false: solo la primera vez de cada día
  const KEYD = 'owl_cole_intro_day';
  (function () {
const $=id=>document.getElementById(id),T_END=15.2;
const IMG_SRC={chick1:'cole-chick1.png',chick2:'cole-chick2.png',hen:'cole-hen.png',school:'cole-school.png',coop:'cole-coop.png',hay:'cole-hay.png',pile:'cole-pile.png',bg:'cole-bg.jpg'};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k,sm=k=>{k=clamp(k);return k*k*k*(k*(k*6-15)+10)},eo=k=>1-Math.pow(1-clamp(k),3);
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function kf(rows,t){if(t<=rows[0][0])return rows[0].slice(1);for(let i=1;i<rows.length;i++){if(t<=rows[i][0]){const a=rows[i-1],b=rows[i],k=sm((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>lerp(v,b[j+1],k))}}return rows[rows.length-1].slice(1)}
const cv=$('cl-cv'),ctx=cv.getContext('2d'),W=500,H=600;
let DPR=1;function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=cv.getBoundingClientRect();cv.width=Math.round(r.width*DPR)||W;cv.height=Math.round(r.height*DPR)||H}
const IM={};let loaded=0;const names=Object.keys(IMG_SRC);let ready=false,pending=null;
let started=false,missing=[];function load(){if(started)return;started=true;missing=[];const msg=t=>{const l=document.getElementById('cl-load');if(l)l.textContent=t};
 names.forEach(n=>{const base=IMG_SRC[n].replace(/\.\w+$/,''),first=IMG_SRC[n].split('.').pop(),exts=[first].concat(['png','webp','jpg','jpeg'].filter(e=>e!==first));let k=0;const i=new Image();IM[n]=i;
  i.onload=()=>{loaded++;msg('🐥 Cargando '+loaded+'/'+names.length+'…');if(loaded===names.length){ready=true;sampleBg();fit();if(pending){const p=pending;pending=null;p()}}};
  i.onerror=()=>{k++;if(k<exts.length){i.src=base+'.'+exts[k];return}missing.push(base);if(!ready&&missing.length===1){msg('Falta la imagen '+base+' (se salta la animación)');pending=null;setTimeout(()=>{started=false;finish()},2500)}};
  i.src=base+'.'+exts[0]})}
/* ---------- medidas del mundo ---------- */
const R=rng(11),sprH={chick1:84,chick2:84,hen:168,school:330,coop:190,hay:46,pile:40};
const sz=n=>{const i=IM[n],h=sprH[n];return [i.naturalWidth/i.naturalHeight*h,h]};
const DOORX=1150,SCH_BASE=550,SCH_TOP=SCH_BASE-330,COOPDX=150,COOP_BASE=522,HENY=534;
const NCK=6,TS=i=>4.15+i*.1,TA=i=>9.4+i*.4+(i===3?.5:0),lane=i=>522+i*4;
function chickX(i,t){const ts=TS(i),ta=TA(i);if(t<=ts)return COOPDX;let p;
 if(i===3){const t1=6.7,t2=7.7,pa=(t1-ts)/(ta-ts)*.84;p=t<t1?(t-ts)/(ta-ts)*.84:t<t2?pa:lerp(pa,1,(t-t2)/(ta-t2))}else p=(t-ts)/(ta-ts);
 p=clamp(p);const wob=.03*Math.sin(p*Math.PI*5+i*2)*(1-p);return lerp(185,DOORX,clamp(p+wob))}
function chickPos(i,t){const ts=TS(i),x0=chickX(i,t);let x=x0,y=lane(i);
 if(t<ts+.45){const k=clamp((t-ts)/.45);x=lerp(COOPDX,185,k);y=lerp(SCH_TOP*0+436,lane(i),k*k)-Math.sin(k*Math.PI)*26}
 else if(x0>1060)y=lerp(lane(i),514,sm((x0-1060)/90));
 return [x,y]}
const HEN={x1:1225};function henX(t){return t<.45?DOORX:t<1.5?lerp(DOORX,HEN.x1,sm((t-.45)/1.05)):t<11.9?HEN.x1:lerp(HEN.x1,DOORX,sm((t-11.9)/.5))}
/* ---------- partículas ---------- */
const P=[];function spawn(t0,x,y,vx,vy,life,kind){P.push({t0,x,y,vx,vy,life,kind,rot:R()*6.28,vr:(R()-.5)*14,c:['#FACC15','#FDE047','#F59E0B','#EAB308','#FCD34D'][Math.floor(R()*5)],gy:y+R()*16,s:.5+R()*.8})}
for(let k=0;k<46;k++){const a=(-160+R()*140)*Math.PI/180,v=130+R()*260;spawn(4.15,COOPDX+(R()-.5)*60,450+R()*20,Math.cos(a)*v*1.1+60,Math.sin(a)*v,1.6+R()*1.2,k%4==0?'pile':'line')}
for(let k=0;k<22;k++)spawn(3.6+R()*.5,COOPDX+(R()-.5)*120,360,(R()-.5)*60,-30-R()*40,1.2+R(),'line');
for(let i=0;i<NCK;i++)for(let s=TS(i)+.5;s<TA(i);s+=.19){const [x,y]=chickPos(i,s);spawn(s,x-16,y-4,-(50+R()*110),-(60+R()*110),.7+R()*.7,R()<.25?'pile':'line')}
{const [x,y]=chickPos(3,6.7);for(let k=0;k<26;k++){const a=(-170+R()*160)*Math.PI/180,v=90+R()*210;spawn(6.7,x+10,y-8,Math.cos(a)*v,Math.sin(a)*v,1.2+R(),k%3==0?'pile':'line')}}
for(let k=0;k<30;k++)spawn(12.45+R()*.3,DOORX+(R()-.5)*160,260,(R()-.5)*160,-20-R()*60,1.5+R(),'line');
const CF=[];for(let k=0;k<60;k++)CF.push({x:R()*500,vx:(R()-.5)*50,vy:60+R()*120,t0:12.6+R()*1.2,ph:R()*6,r:R()*6.28,c:['#FACC15','#F87171','#4ADE80','#60A5FA','#F472B6','#FDE047'][k%6]});
const floaters=[];for(let i=0;i<16;i++)floaters.push({y:80+R()*480,sp:30+R()*50,ph:R()*6,o:R()*2600,c:['#FACC15','#FDE047','#F59E0B'][i%3]});
/* ---------- burbujas ---------- */
const BUB=[];const addBub=(text,t0,t1,pos)=>BUB.push({text,t0,t1,pos});
addBub('¡Pío, pío! ¡Al cole, pollitos!',1.95,3.6,t=>[henX(t)-30,HENY-218]);
addBub('¡Llegamos tarde!',4.5,5.9,t=>{const [x,y]=chickPos(0,t);return [x+10,y-134]});
addBub('¡Corre, corre!',6.0,7.2,t=>{const [x,y]=chickPos(5,t);return [x+10,y-160]});
addBub('¡Ay, la paja!',6.75,7.9,t=>{const [x,y]=chickPos(3,t);return [x+10,y-120]});
addBub('¡Daos prisa, que son las 9!',8.4,9.9,t=>[HEN.x1-30,HENY-218]);
for(let i=0;i<NCK;i++)addBub(i<NCK-1?'¡'+(i+1)+'!':'¡6! ¡Todos!',TA(i)+.1,TA(i)+.9+(i===NCK-1?.6:0),t=>[HEN.x1-30,HENY-218]);
/* ---------- cámara ---------- */
const CAM=[[0,1130,398,.9],[2.1,1190,420,1.12],[3.3,1190,420,1.2],[4.05,175,440,1.0],[4.7,235,438,1.1],[9.7,1090,432,1.0],[11.5,1160,425,1.16],[12.3,1150,420,1.2],[12.9,1150,388,1.0],[T_END,1150,382,1.06]];
function camAt(t){let [cx,cy,z]=kf(CAM,t);const b=sm((t-4.5)/.7)*(1-sm((t-9.3)/.8));
 if(b>0){let s=0;for(let i=0;i<NCK;i++)s+=chickX(i,t);cx=lerp(cx,s/NCK+35,b);cy=lerp(cy,438,b);z=lerp(z,1.07+.05*Math.sin(t*1.7),b)}return [cx,cy,z,b]}
/* ---------- dibujo ---------- */
function sprite(n,x,y,o={}){const i=IM[n],[w,h]=sz(n),sc=o.sc||1,sx=(o.sx||1)*sc,sy=(o.sy||1)*sc;ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.scale(sx,sy);if(o.alpha!==undefined)ctx.globalAlpha=o.alpha;ctx.drawImage(i,-w*(o.ax===undefined?.5:o.ax),-h*(o.ay===undefined?1:o.ay),w,h);ctx.restore()}
function shadow(x,y,rx,a=.28){ctx.save();ctx.translate(x,y);ctx.scale(1,.2);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(50,25,0,${a})`);g.addColorStop(1,'rgba(50,25,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,6.283);ctx.fill();ctx.restore()}
function bubble(text,x,y,s,a){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=a;ctx.font='700 17px Fredoka,system-ui,sans-serif';const w=ctx.measureText(text).width+30,h=36,r=14,l=-w/2,tp=-h/2;
 ctx.beginPath();ctx.moveTo(l+r,tp);ctx.lineTo(l+w-r,tp);ctx.quadraticCurveTo(l+w,tp,l+w,tp+r);ctx.lineTo(l+w,tp+h-r);ctx.quadraticCurveTo(l+w,tp+h,l+w-r,tp+h);ctx.lineTo(l+34,tp+h);ctx.lineTo(l+16,tp+h+20);ctx.lineTo(l+18,tp+h);ctx.lineTo(l+r,tp+h);ctx.quadraticCurveTo(l,tp+h,l,tp+h-r);ctx.lineTo(l,tp+r);ctx.quadraticCurveTo(l,tp,l+r,tp);ctx.closePath();
 ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#A81717';ctx.lineJoin='round';ctx.stroke();ctx.fillStyle='#7F1D1D';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,0,1);ctx.restore()}
function arcs(x,y,t,dir,k=1){ctx.save();ctx.translate(x,y);ctx.scale(dir,1);ctx.strokeStyle='#F59E0B';ctx.lineCap='round';ctx.lineWidth=3.2;for(let i=0;i<3;i++){const ph=(t*5+i/3)%1;ctx.globalAlpha=(1-ph)*.9*k;ctx.beginPath();ctx.arc(0,0,8+ph*22,-.9,.9);ctx.stroke()}ctx.restore()}
let bgTop='#3F8DE6',bgBot='#6AA43A';function sampleBg(){try{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d'),b=IM.bg;x.drawImage(b,0,0,b.naturalWidth,b.naturalHeight,0,0,8,8);const px=(i,j)=>{const d=x.getImageData(i,j,1,1).data;return `rgb(${d[0]},${d[1]},${d[2]})`};bgTop=px(4,0);bgBot=px(4,7)}catch(e){}}
function render(t){
 if(!ready){pending=()=>render(t);return}
 {const l=document.getElementById('cl-load');if(l)l.remove()}
 const [cx,cy,z]=camAt(t),[cx2]=camAt(t+.03),[cx0]=camAt(t-.03),vel=(cx2-cx0)/.06,b=camAt(t)[3];
 const tilt=(clamp(-vel*.0022,-6,6)+Math.sin(t*.9)*.4)*Math.PI/180,shake=b*(Math.sin(t*41)*1.4+Math.cos(t*27)*1.1)+(t>3.4&&t<4.2?Math.sin(t*90)*2:0);
 const k=DPR*cv.width/(W*DPR);ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
 const base=cv.width/W;ctx.setTransform(base,0,0,base,0,0);
 ctx.fillStyle=bgTop;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(250,300);ctx.rotate(tilt);ctx.scale(z,z);ctx.translate(-cx,-(cy+shake));
 /* fondo con parallax */
 const bg=IM.bg,bw=1500,bh=bw*bg.naturalHeight/bg.naturalWidth,bx=-260+cx*.5,by=516-bh*.78;
 ctx.fillStyle=bgTop;ctx.fillRect(bx-400,by-900,bw+800,900+2);ctx.fillStyle=bgBot;ctx.fillRect(bx-400,by+bh-2,bw+800,900);ctx.drawImage(bg,bx,by,bw,bh);{const gg=ctx.createLinearGradient(0,by+bh-70,0,by+bh+4);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(1,bgBot);ctx.fillStyle=gg;ctx.fillRect(bx,by+bh-70,bw,74)}
 ctx.globalAlpha=.25;ctx.fillStyle=bgTop;ctx.fillRect(bx-400,by-300,bw+800,300);ctx.globalAlpha=1;
 /* decorado */
 const [hw]=sz('hay');[[325,528,1],[860,540,1],[1395,538,1],[40,540,1]].forEach(([x,y])=>sprite('hay',x,y,{sc:1}));
 const [cw,ch]=sz('coop'),csh=(t>3.35&&t<4.15)?Math.sin(t*70)*3.2:0,cl=COOPDX-.351*cw;
 shadow(cl+cw*.5,COOP_BASE,cw*.62,.3);sprite('coop',cl+cw*.5+csh,COOP_BASE,{rot:csh*.004,ay:1});
 /* mirillas de pollitos en la puerta */
 if(t<4.25){ctx.save();ctx.beginPath();ctx.ellipse(COOPDX,448,19,22,0,0,6.283);ctx.clip();for(let i=0;i<3;i++){const bob=Math.sin(t*5+i*2)*3+(t>2.8?Math.abs(Math.sin(t*14+i))*5:0);sprite('chick'+(1+i%2),COOPDX-16+i*16+csh,484-bob,{sc:.42})}ctx.restore()}
 const [sw]=sz('school'),sl=DOORX-.359*sw,pulse=t>12.5?1+Math.sin((t-12.5)*20)*.01*Math.exp(-(t-12.5)*.9):1;
 shadow(sl+sw*.5,SCH_BASE-2,sw*.75,.3);sprite('school',sl+sw*.5,SCH_BASE,{sy:pulse});
 /* luz de la puerta */
 if(t>.45&&t<12.6){const a=t<.9?sm((t-.45)/.45):t<12?1:1-sm((t-12)/.6);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(DOORX,498,2,DOORX,498,70);g.addColorStop(0,`rgba(255,200,90,${.5*a})`);g.addColorStop(1,'rgba(255,200,90,0)');ctx.fillStyle=g;ctx.fillRect(DOORX-80,420,160,130);ctx.restore()}
 if(t>12.5){arcs(sl+.42*sw-6,SCH_TOP+.17*330-6,t,-1,Math.exp(-(t-12.5)*.5));arcs(sl+.42*sw+6,SCH_TOP+.17*330-6,t,1,Math.exp(-(t-12.5)*.5))}
 /* personajes (ordenados por y) */
 const items=[];
 const hv=t>.45&&t<12.45;if(hv)items.push({y:HENY,f:drawHen});
 for(let i=0;i<NCK;i++){const ts=TS(i),ta=TA(i);if(t>=ts&&t<ta+.45)items.push({y:chickPos(i,t)[1]+(i===3&&t>6.6&&t<7.8?5:0),f:()=>drawChick(i)})}
 items.sort((a,b)=>a.y-b.y);items.forEach(o=>o.f());
 function drawChick(i){const ts=TS(i),ta=TA(i),[x,y]=chickPos(i,t),run=t>ts+.45&&t<ta,ph=t*13+i*1.7,s=Math.sin(ph),hop=run?Math.abs(s)*13:0,air=(t<ts+.45)?0:0;
  let rot=run?.1+Math.sin(ph*.5)*.05:Math.sin(t*30)*.12,sx=1,sy=1,sc=(i%3===0?1.04:i%3===1?.96:1),al=1;
  if(run){const u=hop/13;sy=.9+u*.2;sx=1.08-u*.14}
  if(t<ts+.45){sy=1.12;sx=.9;rot=-.25*Math.sin(clamp((t-ts)/.45)*Math.PI)}
  let lying=false;if(i===3&&t>6.65&&t<7.7){const kk=t<6.85?(t-6.65)/.2:t<7.3?1:1-sm((t-7.3)/.4);rot=lerp(.1,1.5,clamp(kk));lying=kk>.4;sx=1;sy=1}
  if(t>ta){const kk=clamp((t-ta)/.45);sc*=1-.4*kk;al=1-kk;rot=0}
  const gy=(t<ts+.45)?lane(i):y;shadow(x,gy,34*sc*(1-hop/60),.3*al);
  sprite(i%2?'chick2':'chick1',x,y-hop,{sc,sx,sy,rot,alpha:al});
  if(lying&&t<7.7){ctx.save();ctx.font='18px sans-serif';ctx.textAlign='center';for(let q=0;q<3;q++){const a=t*6+q*2.1;ctx.fillText(q%2?'✨':'⭐',x+30+Math.cos(a)*26,y-72+Math.sin(a)*8)}ctx.restore()}}
 function drawHen(){const x=henX(t),walking=(t>.45&&t<1.5)||(t>11.9&&t<12.4),calling=t>1.9&&t<3.6,rush=t>8.3&&t<9.7,counting=t>9.4&&t<11.9;
  const appear=t<.9?sm((t-.45)/.45):1,out=t>12.1?clamp((t-12.1)/.35):0,al=appear*(1-out),sc=(.6+.4*appear)*(1-.4*out);
  const ph=t*9,bob=walking?Math.abs(Math.sin(ph))*7:Math.sin(t*3)*1.5;let rot=0,sx=1,sy=1;
  if(walking){rot=Math.sin(ph)*.05;sy=.96+bob*.008}
  if(calling){rot=Math.sin(t*15)*.05;sy=1+Math.sin(t*15)*.025}
  if(rush){rot=Math.sin(t*20)*.07+.03;sy=1+Math.sin(t*20)*.035;sx=1-Math.sin(t*20)*.02}
  if(counting){rot=-.04+Math.sin(t*5)*.02}
  const gy=HENY;shadow(x,gy,62*sc,.32*al);sprite('hen',x,gy-bob,{sc,sx,sy,rot,alpha:al});
  if(calling||rush){const [w,h]=sz('hen');arcs(x-.5*w*.99*sc+.085*w*sc-0,gy-h*sc*.35+Math.sin(t*15)*4,t*(rush?1.5:1),-1)}}
 /* paja */
 P.forEach(p=>{const a=t-p.t0;if(a<0||a>p.life)return;const x=p.x+p.vx*a;let y=p.y+p.vy*a+520*a*a,rot=p.rot+p.vr*a;if(y>p.gy){y=p.gy;rot=p.rot}const al=a>p.life*.7?1-(a-p.life*.7)/(p.life*.3):1;
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=al;if(p.kind==='pile'){const[w,h]=sz('pile');ctx.scale(p.s*.7,p.s*.7);ctx.drawImage(IM.pile,-w/2,-h/2,w,h)}else{ctx.strokeStyle=p.c;ctx.lineCap='round';ctx.lineWidth=2.6*p.s+.8;ctx.beginPath();ctx.moveTo(-8*p.s,0);ctx.lineTo(8*p.s,0);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-6*p.s,-.8);ctx.lineTo(5*p.s,-.8);ctx.stroke()}ctx.restore()});
 /* burbujas (en el mundo) */
 BUB.forEach(B=>{if(t<B.t0||t>B.t1)return;const a=t-B.t0,kk=eo(a/.18)*(1-clamp((t-(B.t1-.2))/.2)),[x,y]=B.pos(t);bubble(B.text,x,y,.55+.45*kk+Math.sin(a*11)*.02*(1-clamp(a/.6)),clamp(kk*1.5))});
 ctx.restore();
 /* primer plano: pajas volando */
 floaters.forEach(f=>{const u=((f.o+t*f.sp*2.2)%2900)-300-cx*.35,x=u,y=f.y+Math.sin(t*1.6+f.ph)*26;if(x<-30||x>530)return;ctx.save();ctx.translate(x,y);ctx.rotate(t*2.4+f.ph);ctx.globalAlpha=.85;ctx.strokeStyle=f.c;ctx.lineCap='round';ctx.lineWidth=3.6;ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(10,0);ctx.stroke();ctx.restore()});
 /* luz cálida y confeti */
 const lg=ctx.createRadialGradient(430,40,10,430,40,420);lg.addColorStop(0,'rgba(255,236,150,.28)');lg.addColorStop(1,'rgba(255,236,150,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
 CF.forEach(c=>{const a=t-c.t0;if(a<0)return;const y=-20+c.vy*a+30*a*a,x=c.x+c.vx*a+Math.sin(a*3+c.ph)*22;if(y>620)return;ctx.save();ctx.translate(x,y);ctx.rotate(c.r+a*5);ctx.fillStyle=c.c;ctx.fillRect(-4.5,-2.5,9,5);ctx.restore()});
 /* HUD */
 const mm=t<3?55:t<5?56:t<7?57:t<9.3?58:t<12.4?59:60;$('cl-clock').textContent='⏰ '+(mm===60?'9:00':'8:'+mm);$('cl-clock').className=(t>3.8&&t<12.4)?'rush':'';$('cl-clock').style.transform=(t>5&&t<12.4)?`translateX(${(Math.sin(t*50)*1.2).toFixed(1)}px)`:'';
 const barH=8*(sm(t/.6)*(1-sm((t-(T_END-.5))/.5)));$('cl-bt').style.height=barH+'%';$('cl-bb').style.height=barH+'%';
 $('cl-lines').style.opacity=clamp((Math.abs(vel)-700)/1500).toFixed(2);
 const ti=$('cl-title'),ta2=clamp((t-12.7)/.6);ti.style.opacity=ta2>0?1:0;ti.style.transform=`scale(${(.4+.6*eo(ta2)+Math.sin(t*6)*.02*ta2).toFixed(3)}) rotate(${(Math.sin(t*4)*1.6*ta2).toFixed(2)}deg)`}
window.__render=render;
/* ---------- sonido ---------- */
let AC=null;function tone(f,d,type='sine',v=.12,f2){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
const EV=[];const ev=(t,f)=>EV.push([t,f]);
for(let k=0;k<7;k++)ev(1.95+k*.2,()=>{tone(1318,.35,'sine',.1);tone(1976,.3,'sine',.05)});
for(let k=0;k<NCK;k++)ev(4.15+k*.1,()=>tone(1500+k*140,.12,'square',.04,2400+k*100));
for(let s=4.6,j=0;s<9.3;s+=.16,j++)ev(s,()=>tone(j%2?190:150,.05,'triangle',.05));
ev(6.68,()=>tone(900,.5,'sine',.1,200));
for(let k=0;k<5;k++)ev(8.5+k*.22,()=>tone(1318,.3,'sine',.08));
for(let i=0;i<NCK;i++)ev(TA(i),()=>tone([523,587,659,698,784,1047][i],.3,'triangle',.12));
ev(12.5,()=>{tone(784,.9,'sine',.16);tone(1568,.7,'sine',.06)});ev(13.0,()=>{tone(659,.9,'sine',.16);tone(1318,.7,'sine',.06)});
[523,659,784,1047].forEach((f,k)=>ev(12.75+k*.11,()=>tone(f,.4,'triangle',.1)));
/* ---------- reproductor ---------- */
let raf=0,t0=0,last=0,onEnd=null;function stop(){cancelAnimationFrame(raf);raf=0}
function play(cb){stop();onEnd=cb||null;if(!ready){pending=()=>play(cb);return}fit();t0=performance.now();last=-1;render(0);const loop=now=>{const t=(now-t0)/1000;EV.forEach(e=>{if(e[0]>last&&e[0]<=t&&t-e[0]<.4)e[1]()});last=t;render(Math.min(t,T_END));if(t>=T_END){stop();onEnd&&onEnd();return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
$('cl-skip').onclick=()=>{stop();finish()};window.addEventListener('resize',()=>{if(ov.style.display!=='none')fit()});
function finish(){stop();ov.style.display='none';const f=after;after=null;f&&f()}
let after=null;

app.coleIntro=function(cb){load();after=cb;ov.style.display='flex';$('cl-skip').style.display='';
  const go=()=>{fit();play(finish)};
  if(ready)go();else{pending=go;setTimeout(()=>{if(!ready){pending=null;finish()}},8000)}};

  })();
  const base = app.enterChickAdventure.bind(app);
  app.enterChickAdventure = function () {
    const args = arguments, today = new Date().toDateString();
    let seen = false; try { seen = localStorage.getItem(KEYD) === today; } catch (e) {}
    if (!SIEMPRE && seen) return base.apply(app, args);
    try { localStorage.setItem(KEYD, today); } catch (e) {}
    try { app.coleIntro(() => base.apply(app, args)); } catch (e) { base.apply(app, args); }
  };
})();
