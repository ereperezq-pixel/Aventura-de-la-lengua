/* Animación "Clase en el campo" (v3.7.0): los dragoncitos aprenden con el maestro bajo la haya.
   Se reproduce al entrar en el Valle de los Dragones (Conocimiento del Medio). Canvas + imágenes clase-*.png / clase-bg.jpg. Botón Saltar. */
(function () {
  const st = document.createElement('style'); st.textContent = '#cn-ov{position:fixed;inset:0;z-index:99999;background:rgba(10,30,15,.94);display:flex;align-items:center;justify-content:center;padding:8px}#cn-ov *{box-sizing:border-box;font-family:inherit}\n\n#cn-stage{width:100%;max-width:500px;aspect-ratio:5/6;max-height:96vh;margin:auto;position:relative;overflow:hidden;border-radius:26px;border:4px solid #86EFAC;background:#000;box-shadow:0 10px 30px rgba(0,0,0,.15)}\n#cn-cv{position:absolute;inset:0;width:100%;height:100%;display:block}\n#cn-ov .bar{position:absolute;left:0;right:0;background:#14352A;z-index:4;height:0}\n#cn-bt{top:0;display:flex;align-items:center;justify-content:space-between;padding:0 10px;overflow:hidden}#cn-bb{bottom:0}\n#cn-hud{color:#FDE047;font-weight:700;font-size:.95rem;display:flex;gap:6px;align-items:center;white-space:nowrap}#cn-hud .ic{font-size:1.05rem;transition:opacity .3s,transform .3s}\n#cn-skip{border:none;background:#fff;color:#166534;font-weight:700;border-radius:12px;padding:3px 10px;font-size:.8rem;cursor:pointer}\n#cn-vig{position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(ellipse at center,transparent 58%,rgba(10,40,20,.32) 100%)}\n#cn-title{position:absolute;left:0;right:0;top:13%;z-index:5;text-align:center;pointer-events:none;opacity:0}\n#cn-title .t1{font-size:1.9rem;font-weight:700;color:#fff;line-height:1.05;-webkit-text-stroke:7px #166534;paint-order:stroke fill;text-shadow:0 6px 0 rgba(0,0,0,.25)}\n#cn-title .t2{margin-top:12px;display:flex;justify-content:center;gap:10px}\n#cn-title .t2 span{display:inline-block;background:#fff;border:4px solid #86EFAC;border-radius:16px;width:54px;height:54px;line-height:48px;font-size:1.8rem}\n'; document.head.appendChild(st);
  const box = document.createElement('div'); box.innerHTML = '<div id="cn-ov" style="display:none"><div id="cn-stage"><div id="cn-load" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#FDE047;font-size:1.2rem;font-weight:700;text-align:center;padding:20px">🐉 Cargando…</div><canvas id="cn-cv"></canvas><div id="cn-vig"></div><div class="bar" id="cn-bt"><span id="cn-hud"></span><button id="cn-skip">Saltar ⏭️</button></div><div class="bar" id="cn-bb"></div><div id="cn-title"><div class="t1">¡Vamos a descubrir<br>el mundo!</div><div class="t2"><span>🔎</span><span>🌿</span><span>🐞</span><span>🐸</span></div></div></div></div>'; document.body.appendChild(box.firstChild);
  const ov = document.getElementById('cn-ov');
  const SIEMPRE = false;   // true: sale cada vez; false: solo la primera vez de cada día
  const KEYD = 'owl_clase_intro_day';
  (function () {
const $=id=>document.getElementById(id),T_END=21.5;
const IMG_SRC={"teacher": "clase-teacher.png", "haya": "clase-haya.png", "d_escribe": "clase-d_escribe.png", "d_rojo": "clase-d_rojo.png", "d_azul": "clase-d_azul.png", "d_verde": "clase-d_verde.png", "d_dormido": "clase-d_dormido.png", "robin": "clase-robin.png", "butterfly": "clase-butterfly.png", "bee": "clase-bee.png", "ladybug": "clase-ladybug.png", "frog_sit": "clase-frog_sit.png", "frog_jump": "clase-frog_jump.png", "easel": "clase-easel.png", "flowers": "clase-flowers.png", "grass": "clase-grass.png", "leaves": "clase-leaves.png", "nuts": "clase-nuts.png", "bg": "clase-bg.jpg"};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k,sm=k=>{k=clamp(k);return k*k*k*(k*(k*6-15)+10)},eo=k=>1-Math.pow(1-clamp(k),3);
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function kf(rows,t){if(t<=rows[0][0])return rows[0].slice(1);for(let i=1;i<rows.length;i++){if(t<=rows[i][0]){const a=rows[i-1],b=rows[i],k=sm((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>lerp(v,b[j+1],k))}}return rows[rows.length-1].slice(1)}
const cv=$('cn-cv'),ctx=cv.getContext('2d'),W=500,H=600;
function fit(){const DPR=Math.min(2,window.devicePixelRatio||1),r=cv.getBoundingClientRect();cv.width=Math.round(r.width*DPR)||W;cv.height=Math.round(r.height*DPR)||H}
const IM={};let loaded=0,ready=false,pending=null;const names=Object.keys(IMG_SRC);
let bgTop='#4A9BE8',bgBot='#5FA83A';
function sampleBg(){try{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d'),b=IM.bg;x.drawImage(b,0,0,b.naturalWidth,b.naturalHeight,0,0,8,8);const px=(i,j)=>{const d=x.getImageData(i,j,1,1).data;return `rgb(${d[0]},${d[1]},${d[2]})`};bgTop=px(4,0);bgBot=px(4,7)}catch(e){}}
let started=false,missing=[];function load(){if(started)return;started=true;missing=[];const msg=t=>{const l=document.getElementById('cn-load');if(l)l.textContent=t};
 names.forEach(n=>{const base=IMG_SRC[n].replace(/\.\w+$/,''),first=IMG_SRC[n].split('.').pop(),exts=[first].concat(['png','webp','jpg','jpeg'].filter(e=>e!==first));let k=0;const i=new Image();IM[n]=i;
  i.onload=()=>{loaded++;msg('🐉 Cargando '+loaded+'/'+names.length+'…');if(loaded===names.length){ready=true;sampleBg();fit();if(pending){const p=pending;pending=null;p()}}};
  i.onerror=()=>{k++;if(k<exts.length){i.src=base+'.'+exts[k];return}missing.push(base);if(!ready&&missing.length===1){msg('Falta la imagen '+base+' (se salta la animación)');pending=null;setTimeout(()=>{started=false;finish()},2500)}};
  i.src=base+'.'+exts[0]})}
const H_={teacher:200,haya:480,d_escribe:112,d_rojo:112,d_azul:112,d_verde:112,d_dormido:70,robin:56,butterfly:58,bee:44,ladybug:44,frog_sit:48,frog_jump:56,easel:168,flowers:100,grass:96,leaves:60,nuts:52};
const sz=n=>{const i=IM[n],h=H_[n];return [i.naturalWidth/i.naturalHeight*h,h]};
function sprite(n,x,y,o={}){const i=IM[n],[w,h]=sz(n),sc=o.sc||1;ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.scale((o.sx===undefined?1:o.sx)*sc,(o.sy===undefined?1:o.sy)*sc);if(o.alpha!==undefined)ctx.globalAlpha=o.alpha;ctx.drawImage(i,-w*(o.ax===undefined?.5:o.ax),-h*(o.ay===undefined?1:o.ay),w,h);ctx.restore()}
function shadow(x,y,rx,a=.28){ctx.save();ctx.translate(x,y);ctx.scale(1,.2);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(20,45,10,${a})`);g.addColorStop(1,'rgba(20,45,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,6.283);ctx.fill();ctx.restore()}
function bubble(lines,x,y,s,a,V){ctx.save();ctx.font='700 18px Fredoka,system-ui,sans-serif';const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+32,h=lines.length*25+16,r=14,l=-w/2,tp=-h/2;s=s/V.z*.95;const hw=w*s/2;x=Math.min(Math.max(x,V.x0+hw+8),V.x1-hw-8);y=Math.max(y,V.y0+60/V.z+h*s/2+6);ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=a;
 ctx.beginPath();ctx.moveTo(l+r,tp);ctx.lineTo(l+w-r,tp);ctx.quadraticCurveTo(l+w,tp,l+w,tp+r);ctx.lineTo(l+w,tp+h-r);ctx.quadraticCurveTo(l+w,tp+h,l+w-r,tp+h);ctx.lineTo(l+36,tp+h);ctx.lineTo(l+16,tp+h+20);ctx.lineTo(l+18,tp+h);ctx.lineTo(l+r,tp+h);ctx.quadraticCurveTo(l,tp+h,l,tp+h-r);ctx.lineTo(l,tp+r);ctx.quadraticCurveTo(l,tp,l+r,tp);ctx.closePath();
 ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#166534';ctx.lineJoin='round';ctx.stroke();ctx.fillStyle='#14532D';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((t,i)=>ctx.fillText(t,0,tp+8+12.5+i*25+1));ctx.restore()}
function meshSprite(n,x,y,o,F){const i=IM[n],[w,h]=sz(n),sc=o.sc||1,N=8,M=10,iw=i.naturalWidth,ih=i.naturalHeight,P=[];
 for(let j=0;j<=M;j++){P[j]=[];for(let k=0;k<=N;k++){const u=k/N,v=j/M,d=F(u,v);P[j][k]=[-w*(o.ax===undefined?.5:o.ax)+u*w+d[0],-h+v*h+d[1]]}}
 ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.scale((o.sx===undefined?1:o.sx)*sc,(o.sy===undefined?1:o.sy)*sc);if(o.alpha!==undefined)ctx.globalAlpha=o.alpha;
 for(let j=0;j<M;j++)for(let k=0;k<N;k++){const p00=P[j][k],p01=P[j][k+1],p10=P[j+1][k],p11=P[j+1][k+1],x0=Math.round(k*iw/N),x1=Math.round((k+1)*iw/N),y0=Math.round(j*ih/M),y1=Math.round((j+1)*ih/M),L=Math.min(p00[0],p10[0]),T=Math.min(p00[1],p01[1]),Rr=Math.max(p01[0],p11[0]),B=Math.max(p10[1],p11[1]);if(Rr-L<=0||B-T<=0)continue;ctx.drawImage(i,x0,y0,x1-x0,y1-y0,L-.3,T-.3,Rr-L+.9,B-T+.9)}
 ctx.restore()}
const FS={
 stu:(k,i,t,rc)=>{const ph=i*1.7,sw=Math.sin(t*1.5+ph)*(1.6+rc*3.5),nod=Math.sin(t*2.3+ph);return (u,v)=>{let dx=0,dy=0;const top=Math.pow(Math.max(0,1-v/.8),1.6);dx+=sw*top;dy-=Math.abs(Math.sin(t*1.5+ph))*1.3*top;
  if(v<.4)dy+=nod*2.4*(.4-v)/.4*(1+rc*1.6)*(1-sm((u-.5)/.3));
  if(u>.5&&v>.15&&v<.75){const wu=Math.sin((u-.5)/.5*Math.PI/2),wv=Math.cos((v-.45)/.3*Math.PI/2),f=(.5+.5*Math.sin(t*(3.4+rc*5)+ph))*(6+rc*6);dy-=f*wu*wv;dx+=f*.25*wu*wv}
  if(u>.55&&v>.5&&v<.9){const wt=sm((u-.55)/.45)*sm((v-.5)/.3)*(v<.78?1:sm((.9-v)/.12)),q=Math.sin(t*3+ph-u*4);dy+=q*4*wt*(1+rc*.6);dx+=Math.cos(t*3+ph-u*4)*2.4*wt}
  if(k==='hand'&&u<.5&&v>.2&&v<.6){const wa=Math.cos(u/.5*Math.PI/2)*Math.cos((v-.4)/.2*Math.PI/2),q=t*(4+rc*6)+ph;dx+=Math.sin(q)*6*wa*(1+rc);dy+=Math.cos(q)*3.5*wa}
  if(k==='write'&&u<.58&&v>.48&&v<.82){const wa=Math.cos((v-.65)/.17*Math.PI/2)*Math.cos(Math.max(-1,Math.min(1,(u-.3)/.28))*Math.PI/2);dx+=Math.sin(t*14)*2.4*wa;dy+=Math.cos(t*11)*1.8*wa}
  return [dx,dy]}},
 teacher:(t,talk,r)=>{const sw=Math.sin(t*1.4)*1.8,nod=Math.sin(t*(talk?9:2.2));return (u,v)=>{let dx=0,dy=0;const top=Math.pow(Math.max(0,1-v/.85),1.5);dx+=sw*top;dy-=Math.abs(Math.sin(t*1.4))*1.2*top;
  if(v<.45)dy+=nod*(talk?3.2:1.6)*(.45-v)/.45*sm((u-.15)/.25);
  if(u>.65&&v>.28&&v<.68){const wm=Math.sin((u-.65)/.35*Math.PI/2)*Math.cos((v-.48)/.2*Math.PI/2),q=t*(3.1+r*4);dx+=Math.sin(q)*5*wm*(1+r*2);dy+=Math.cos(q)*6*wm}
  if(u<.45&&v>.25&&v<.72){const wu=Math.cos(u/.45*Math.PI/2),wv=Math.cos((v-.48)/.24*Math.PI/2);dy-=(.5+.5*Math.sin(t*3.3))*8*wu*wv*(1+r*.6)}
  if(u<.45&&v>.55&&v<.92){const wt=sm(1-u/.45)*sm((v-.55)/.28)*(v<.8?1:sm((.92-v)/.12));dy+=Math.sin(t*2.6-u*4)*5*wt;dx+=Math.cos(t*2.6-u*4)*3*wt}
  return [dx,dy]}},
 robin:t=>(u,v)=>{let dx=0,dy=0;if(u<.62&&v<.78){const w=(1-u/.62)*(1-v/.78);dy+=Math.sin(t*26)*20*w;dx-=Math.cos(t*26)*4*w}return [dx,dy]},
 bee:t=>(u,v)=>{let dy=0;if(v<.45&&u>.12&&u<.75)dy+=Math.sin(t*60)*5*(1-v/.45);return [0,dy]}
};
/* ---------- guion ---------- */
const TX=285,TY=526,TREE=740;
const STU=[{n:'d_escribe',x:395,y:538,k:'write'},{n:'d_rojo',x:460,y:528,k:'hand'},{n:'d_azul',x:525,y:542,k:'hand'},{n:'d_verde',x:590,y:532,k:'hand'}];
const BUB=[],bub=(lines,t0,t1,pos)=>BUB.push({lines,t0,t1,pos});
const tpos=()=>[TX+30,TY-262];
bub(['¡Hola, dragoncitos!','Hoy la clase es en el campo 🌿'],2.9,4.5,tpos);
bub(['¡Un petirrojo! Es un AVE','Vertebrado: tiene huesos y plumas'],4.8,7.2,tpos);
bub(['¡Una mariposa! Es un INSECTO','Invertebrado: no tiene huesos'],7.7,10.3,tpos);
bub(['¡Una abeja! Insecto de 6 patas','y 4 alas transparentes'],10.6,12.8,tpos);
bub(['La mariquita es un insecto','¡Cuenta sus puntitos!'],13.1,15.4,tpos);
bub(['¡Una rana! Es un ANFIBIO','Vertebrado: vive en agua y tierra'],15.9,18.2,tpos);
bub(['¡Hoy habéis aprendido mucho!'],18.5,19.7,tpos);
bub(['¡Yo lo sé!'],5.5,6.8,t=>[STU[1].x,STU[1].y-146]);
bub(['¡Qué bonita!'],8.3,9.6,t=>[STU[2].x,STU[2].y-146]);
bub(['Apunto: 6 patas ✏️'],11.3,12.6,t=>[STU[0].x,STU[0].y-146]);
bub(['¡Bzzz! ¡Cuidado!'],10.8,11.9,t=>[STU[3].x,STU[3].y-146]);

bub(['¡Croac!'],16.9,18.0,t=>[STU[2].x,STU[2].y-146]);
const REACT=[4.7,7.6,10.5,13.1,15.8,18.5];
const react=(t,i)=>{let v=0;REACT.forEach(r=>{const d=t-r-i*.11;if(d>0&&d<1.3)v=Math.max(v,Math.exp(-d*3.4)*Math.abs(Math.sin(d*10)))});return v};
const FROG=[[15.9,820,745],[16.9,745,670],[17.9,670,595]];
const frogPos=t=>{let x=820,y=544,air=false,p=0;for(const [t0,a,b] of FROG){if(t>=t0&&t<t0+.62){p=(t-t0)/.62;x=lerp(a,b,p);y=544-Math.sin(p*Math.PI)*70;air=true;return {x,y,air,p}}if(t>=t0+.62)x=b}return {x,y,air,p}};
const CAM=[[0,780,175,.86],[1.5,770,215,.9],[2.9,440,428,.95],[4.4,440,430,.95],[5.6,620,400,.95],[7.1,680,415,.98],[7.7,470,420,1.03],[9.9,540,405,1.0],[10.6,580,425,1.08],[12.5,430,430,1.05],[13.0,430,505,1.5],[15.4,700,505,1.5],[15.8,690,470,1.1],[18.2,560,440,1.0],[19.0,540,400,.82],[T_END,540,398,.84]];
/* partículas */
const R=rng(5);const LEAF=[];for(let i=0;i<34;i++)LEAF.push({t0:1.2+i*.6,x:TREE-120+R()*300,y:110+R()*90,sp:34+R()*20,amp:24+R()*30,ph:R()*6,rs:2+R()*3,c:['#4ADE80','#22C55E','#86EFAC','#16A34A'][i%4],s:.8+R()*.7});
const FIRE=[];for(let i=0;i<18;i++)FIRE.push({x:R()*1200,y:100+R()*480,ph:R()*6,sp:6+R()*10});
const CF=[];for(let k=0;k<50;k++)CF.push({x:R()*500,vx:(R()-.5)*50,vy:50+R()*100,t0:18.8+R()*1.4,ph:R()*6,r:R()*6.28,c:['#4ADE80','#FACC15','#F9A8D4','#60A5FA','#FDE68A','#86EFAC'][k%6]});
const FG=[[130,'flowers'],[260,'grass'],[420,'leaves'],[560,'nuts'],[700,'flowers'],[860,'grass'],[1000,'flowers'],[1120,'leaves']];
/* ---------- render ---------- */
let hudCache='';
function render(t){
 if(!ready){pending=()=>render(t);return}{const l=document.getElementById('cn-load');if(l)l.remove()}
 const [cx,cy,z]=kf(CAM,t),tilt=0;
 const base=cv.width/W;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(base,0,0,base,0,0);
 ctx.fillStyle=bgTop;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(250,300);ctx.rotate(tilt);ctx.scale(z,z);ctx.translate(-cx,-cy);
 const bg=IM.bg,bw=1700,bh=bw*bg.naturalHeight/bg.naturalWidth,bx=95,by=520-.714*bh;
 ctx.fillStyle=bgTop;ctx.fillRect(bx-400,by-900,bw+800,901);ctx.fillStyle=bgBot;ctx.fillRect(bx-400,by+bh-2,bw+800,900);ctx.drawImage(bg,bx,by,bw,bh);
 {const gt=ctx.createLinearGradient(0,by,0,by+110);gt.addColorStop(0,bgTop);gt.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.globalAlpha=1;ctx.fillStyle=gt;ctx.fillRect(bx,by-1,bw,111);ctx.restore()}
 {const gg=ctx.createLinearGradient(0,by+bh-60,0,by+bh+3);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(1,bgBot);ctx.fillStyle=gg;ctx.fillRect(bx,by+bh-60,bw,63)}
 /* haya */
 shadow(TREE,528,230,.25);meshSprite('haya',TREE,528,{},(u,v)=>[Math.sin(t*.9+u*3)*1.6*Math.pow(1-v,2),0]);
 /* hojas cayendo (detrás) */
 LEAF.forEach(l=>{const a=t-l.t0;if(a<0||a>10)return;const x=l.x+Math.sin(a*1.3+l.ph)*l.amp,y=l.y+a*l.sp;if(y>540)return;ctx.save();ctx.translate(x,y);ctx.rotate(a*l.rs*.4+l.ph);ctx.scale(l.s,l.s);ctx.globalAlpha=a>9?10-a:1;ctx.fillStyle=l.c;ctx.beginPath();ctx.ellipse(0,0,9,4.6,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(20,83,45,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(8,0);ctx.stroke();ctx.restore()});
 /* elementos del suelo ordenados */
 const items=[];
 items.push({y:530,f:()=>{shadow(175,532,60,.25);sprite('easel',175,532)}});
 items.push({y:TY,f:drawTeacher});
 STU.forEach((s,i)=>items.push({y:s.y,f:()=>drawStu(s,i)}));
 items.push({y:546,f:()=>{const b=Math.sin(t*1.6)*.03;shadow(668,544,70,.25);sprite('d_dormido',668,544,{sy:1+b,sx:1-b*.5});for(let q=0;q<3;q++){const ph=((t*.5+q/3)%1);ctx.save();ctx.globalAlpha=Math.sin(ph*Math.PI);ctx.fillStyle='#fff';ctx.strokeStyle='#14532D';ctx.lineWidth=3;ctx.font=`700 ${16+q*4}px Fredoka,system-ui`;ctx.textAlign='center';const zx=694+q*10+ph*14,zy=476-ph*34;ctx.strokeText('Z',zx,zy);ctx.fillText('Z',zx,zy);ctx.restore()}}});
 if(t>=12.8&&t<15.6){const p=clamp((t-12.8)/2.6);items.push({y:554,f:()=>{const x=360+p*340,wob=Math.sin(t*16);shadow(x,556,24,.3);sprite('ladybug',x,556+Math.abs(wob)*-1.4,{rot:wob*.04})}})}
 if(t>=15.4&&t<=T_END){const f=frogPos(t);items.push({y:f.y+(f.air?40:0),f:()=>{const x=f.x;shadow(x,544,f.air?24:30,f.air?.18:.28);if(f.air){const ang=(f.p-.5)*.5;sprite('frog_jump',x,f.y,{rot:ang,sx:-1})}else{const br=Math.sin(t*3)*.02;sprite('frog_sit',x,544,{sy:1+br})}}})}
 items.sort((a,b)=>a.y-b.y);items.forEach(o=>o.f());
 function drawTeacher(){const talking=BUB.some(b=>b.pos===tpos&&t>=b.t0&&t<=b.t1),r=REACT.reduce((m,rt)=>Math.max(m,(t>rt&&t<rt+1.3)?Math.exp(-(t-rt)*2.4):0),0);
  const bob=Math.abs(Math.sin(t*2.2))*(talking?2.5:1),sy=1+(talking?Math.sin(t*15)*.014:Math.sin(t*1.6)*.006),rot=Math.sin(t*1.7)*.012-r*.045;
  shadow(TX,TY+2,76,.3);meshSprite('teacher',TX,TY-bob*.4,{sy,rot:rot*.6,sx:1-(sy-1)*.5},FS.teacher(t,talking,r))}
 function drawStu(s,i){const rc=react(t,i),idle=Math.sin(t*1.9+i)*.012;let rot=idle,sy=1+Math.sin(t*2.1+i*1.3)*.01,sx=1,hop=rc*7;
  if(s.k==='write')rot+=Math.sin(t*9)*.012;
  if(s.k==='hand'){rot+=Math.sin(t*1.4+i)*.01}
  sy+=rc*.06;sx-=rc*.03;rot-=rc*.05;const al=1;
  shadow(s.x,s.y+2,50,.28*(1-hop/40));meshSprite(s.n,s.x,s.y-hop,{rot:rot*.5,sy,sx},FS.stu(s.k,i,t,rc))}
 /* voladores */
 if(t>=4.0&&t<7.1){const p=(t-4)/3.1,x=-120+p*1250,y=238-74*Math.sin(p*Math.PI)+16*Math.sin(p*13),fl=Math.sin(t*28);meshSprite('robin',x,y+28,{rot:Math.sin(p*13)*.05-.05},FS.robin(t));}
 if(t>=7.0&&t<10.5){const p=(t-7)/3.5,x=60+p*520+Math.sin(p*7)*26,y=330-p*70+Math.sin(p*10)*38,fl=Math.abs(Math.cos(t*12));sprite('butterfly',x,y,{ay:.5,sx:.4+.6*fl,rot:Math.sin(t*3)*.18,alpha:clamp((t-7)/.4)*(1-clamp((t-10.1)/.4))});}
 if(t>=10.3&&t<12.9){const p=(t-10.3)/2.6,x=1000-p*700+Math.sin(p*5)*20,y=310+Math.sin(p*13)*46-p*10,dir=-1;ctx.save();meshSprite('bee',x,y+22,{sx:dir,rot:Math.sin(t*30)*.07,alpha:clamp((t-10.3)/.3)*(1-clamp((t-12.5)/.4))},FS.bee(t));ctx.restore()}
 /* flores primer plano */
 ctx.save();ctx.translate(cx*(1-1.15),0);FG.forEach(([x,n],i)=>{const [w,h]=sz(n);sprite(n,x,672+(i%2)*10,{sc:.95,rot:Math.sin(t*1.2+i)*.015})});ctx.restore();
 /* luciérnagas */
 ctx.save();ctx.globalCompositeOperation='lighter';FIRE.forEach(f=>{const x=((f.x+t*f.sp)%1300)-100+Math.sin(t+f.ph)*20,y=f.y+Math.sin(t*1.3+f.ph)*22,a=.35+.35*Math.sin(t*3+f.ph),g=ctx.createRadialGradient(x,y,0,x,y,9);g.addColorStop(0,`rgba(255,244,150,${a})`);g.addColorStop(1,'rgba(255,244,150,0)');ctx.fillStyle=g;ctx.fillRect(x-9,y-9,18,18)});ctx.restore();
 /* burbujas */
 BUB.forEach(B=>{if(t<B.t0||t>B.t1)return;const a=t-B.t0,k=eo(a/.18)*(1-clamp((t-(B.t1-.2))/.2)),[x,y]=B.pos(t);bubble(B.lines,x,y,.55+.45*k+Math.sin(a*11)*.02*(1-clamp(a/.6)),clamp(k*1.5),{z,x0:cx-250/z,x1:cx+250/z,y0:cy-300/z})});
 ctx.restore();
 /* rayos de luz */
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const o=(Math.sin(t*.5+i*2)+1)/2*.07+.04,x0=300+i*70;const g=ctx.createLinearGradient(x0,0,x0-120,500);g.addColorStop(0,`rgba(255,244,170,${o})`);g.addColorStop(1,'rgba(255,244,170,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0,-10);ctx.lineTo(x0+60,-10);ctx.lineTo(x0-90,520);ctx.lineTo(x0-190,520);ctx.fill()}ctx.restore();
 CF.forEach(c=>{const a=t-c.t0;if(a<0)return;const y=-20+c.vy*a+30*a*a,x=c.x+c.vx*a+Math.sin(a*3+c.ph)*22;if(y>620)return;ctx.save();ctx.translate(x,y);ctx.rotate(c.r+a*5);ctx.fillStyle=c.c;ctx.beginPath();ctx.ellipse(0,0,6,3.2,0,0,6.283);ctx.fill();ctx.restore()});
 /* HUD */
 const seen=[4.4,7.4,10.4,13.0,15.6],ic=['🐦','🦋','🐝','🐞','🐸'];const hs='🔎 Clase de Naturaleza '+ic.map((e,i)=>`<span class="ic" style="opacity:${t>=seen[i]?1:.25};transform:scale(${t>=seen[i]&&t<seen[i]+.6?1.4:1})">${e}</span>`).join('');if(hs!==hudCache){$('cn-hud').innerHTML=hs;hudCache=hs}
 const barH=8*(sm(t/.6)*(1-sm((t-(T_END-.5))/.5)));$('cn-bt').style.height=barH+'%';$('cn-bb').style.height=barH+'%';
 const ti=$('cn-title'),ta=clamp((t-19.3)/.6);ti.style.opacity=ta>0?1:0;ti.style.transform=`scale(${(.4+.6*eo(ta)+Math.sin(t*6)*.02*ta).toFixed(3)}) rotate(${(Math.sin(t*4)*1.4*ta).toFixed(2)}deg)`}

/* ---------- sonido ---------- */
let AC=null;function tone(f,d,type='sine',v=.1,f2){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
const EV=[],ev=(t,f)=>EV.push([t,f]);
BUB.forEach(b=>ev(b.t0,()=>tone(700,.07,'sine',.06,1000)));
for(let s=4.1;s<6.9;s+=.32)ev(s,()=>{tone(2600,.07,'sine',.05,3400);setTimeout(()=>tone(3000,.07,'sine',.05,2500),110)});
[784,988,1319,1568].forEach((f,k)=>ev(7.5+k*.1,()=>tone(f,.35,'triangle',.07)));
for(let s=10.4;s<12.6;s+=.08)ev(s,()=>tone(170+Math.random()*20,.09,'sawtooth',.018));
for(let s=13.0;s<15.4;s+=.22)ev(s,()=>tone(900,.03,'triangle',.04));
FROG.forEach(([t0])=>ev(t0,()=>tone(180,.25,'sine',.12,520)));
[523,659,784,1047,1319].forEach((f,k)=>ev(18.9+k*.1,()=>tone(f,.45,'triangle',.09)));
/* ---------- reproductor ---------- */
let raf=0,t0=0,last=0,onEnd=null;function stop(){cancelAnimationFrame(raf);raf=0}
function play(cb){stop();onEnd=cb||null;if(!ready){pending=()=>play(cb);return}fit();t0=performance.now();last=-1;render(0);const loop=now=>{const t=(now-t0)/1000;EV.forEach(e=>{if(e[0]>last&&e[0]<=t&&t-e[0]<.4)e[1]()});last=t;render(Math.min(t,T_END));if(t>=T_END){stop();onEnd&&onEnd();return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
$('cn-skip').onclick=()=>{stop();finish()};window.addEventListener('resize',()=>{if(ov.style.display!=='none')fit()});
function finish(){stop();ov.style.display='none';const f=after;after=null;f&&f()}
let after=null;
app.claseIntro=function(cb){load();after=cb;ov.style.display='flex';
  const go=()=>{fit();play(finish)};
  if(ready)go();else{pending=go;setTimeout(()=>{if(!ready&&started){pending=null;finish()}},9000)}};

  })();
  const base = app.enterDragonAdventure.bind(app);
  app.enterDragonAdventure = function () {
    const args = arguments, today = new Date().toDateString();
    let seen = false; try { seen = localStorage.getItem(KEYD) === today; } catch (e) {}
    if (!SIEMPRE && seen) return base.apply(app, args);
    try { localStorage.setItem(KEYD, today); } catch (e) {}
    try { app.claseIntro(() => base.apply(app, args)); } catch (e) { base.apply(app, args); }
  };
})();
