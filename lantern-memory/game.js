// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
import {Juice,ease,bloom} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();let shown=0,rp=1,T=0,dim=0,wave=-1;const far=Array.from({length:9},()=>({x:Math.random(),y:Math.random(),s:.25+Math.random()*.35,v:.01+Math.random()*.02,p:Math.random()*6,c:['#ff5d5d','#ffa63d','#ffe066','#5de0a0','#6bb8ff'][Math.random()*5|0]}));
const L=[{c:'#ff5d5d',f:262},{c:'#ffa63d',f:294},{c:'#ffe066',f:330},{c:'#5de0a0',f:392},{c:'#6bb8ff',f:440}];
let st='title',seq=[],pi=0,glow=[0,0,0,0,0],round=0,best=store.get('lm-best'),tm=0,q=[],emb=[];
const pos=i=>{const w=innerWidth,h=innerHeight,cw=w/3,ox=i<3?cw*(i+.5):cw*(i-3+1),oy=i<3?h*.4:h*.66;return{x:ox,y:oy+Math.sin(T*1.1+i*1.7)*7,sw:Math.sin(T*.9+i*2.1)*.05+glow[i]*Math.sin(T*14+i)*.05,s:Math.min(cw*.62,92)}};
const say=t=>$('#msg').textContent=t;
function light(i,t=.55){glow[i]=1;tone(L[i].f,t,'sine',.1);const p=pos(i);J.burst(p.x,p.y,{n:14,col:[L[i].c,'#fff3d0'],speed:90,g:-40,life:1.1,size:5,drag:.97,spread:2.4,angle:-1.57});J.ring(p.x,p.y,{col:L[i].c,r1:p.s*1.5,life:.6,w:4});J.add(.08)}
function play(){st='show';pi=0;say('Watch');seq.push(Math.floor(Math.random()*5));q=[];const gap=Math.max(.32,.62-round*.02);seq.forEach((s,k)=>q.push({t:.9+k*gap,i:s}));tm=0;q.push({t:.9+seq.length*gap+.2,end:1})}
function fail(){st='dead';dim=1;J.fb('large',innerWidth/2,innerHeight*.5,'#ff6f6f');tone(120,.7,'sawtooth',.08,.5);say('Missed one');setTimeout(()=>{const nb=round>best;if(nb){best=round;store.set('lm-best',best)}$('#fs').textContent=round;$('#fb').textContent=nb?'A new best glow.':'Best: '+best;$('#over').classList.remove('hide');st='over'},800)}
function tap(px,py){if(st!=='input')return;for(let i=0;i<5;i++){const p=pos(i);if(Math.hypot(px-p.x,py-p.y)<p.s*.95){light(i,.4);if(i===seq[pi]){pi++;if(pi===seq.length){round++;wave=0;J.fb('medium',innerWidth/2,innerHeight*.5,'#ffe9c9');st='wait';tm=0;say('Round '+round)}}else fail();return}}}
function lantern(i){const p=pos(i),g=glow[i],s=p.s,w=s*.62,h=s*.9;x.save();x.translate(p.x,p.y-h*.9-60);x.rotate(p.sw);x.translate(0,h*.9+60);
  x.strokeStyle='#ffffff55';x.lineWidth=1.5;x.beginPath();x.moveTo(0,-h-60);x.lineTo(0,-h*.6);x.stroke();
  const gl=x.createRadialGradient(0,0,0,0,0,s*(1.1+g*1.3));gl.addColorStop(0,L[i].c+(g>.05?'cc':'33'));gl.addColorStop(1,L[i].c+'00');x.globalAlpha=.35+g*.65;x.fillStyle=gl;x.beginPath();x.arc(0,0,s*(1.1+g*1.3),0,6.3);x.fill();x.globalAlpha=1;
  x.fillStyle='#2b1030';x.beginPath();x.roundRect(-w*.5,-h*.62,w,10,4);x.fill();x.beginPath();x.roundRect(-w*.5,h*.52,w,10,4);x.fill();
  const bd=x.createLinearGradient(0,-h*.55,0,h*.55);bd.addColorStop(0,mix(L[i].c,g));bd.addColorStop(1,mix(L[i].c,g*.8));x.fillStyle=bd;x.globalAlpha=.55+g*.45;x.beginPath();x.ellipse(0,0,w*.55,h*.55,0,0,6.3);x.fill();x.globalAlpha=1;
  x.strokeStyle='#2b103088';x.lineWidth=2;for(const k of[-.5,0,.5]){x.beginPath();x.ellipse(0,0,w*.55*Math.abs(k)+.1,h*.55,0,0,6.3);x.stroke()}
  x.strokeStyle='#ffd9a0';x.lineWidth=2;x.beginPath();x.moveTo(0,h*.62);x.lineTo(0,h*.62+22);x.stroke();x.fillStyle='#ffd9a0';x.beginPath();x.arc(0,h*.62+26,4,0,6.3);x.fill();x.restore()}
const mix=(hex,g)=>{const n=parseInt(hex.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255,k=.45+g*.55;return`rgb(${Math.min(255,r*k+g*60)|0},${Math.min(255,gg*k+g*60)|0},${Math.min(255,b*k+g*60)|0})`};
const stars=Array.from({length:60},()=>({x:Math.random(),y:Math.random()*.7,s:Math.random()*1.5+.3,p:Math.random()*6}));
loop(rdt=>{const w=innerWidth,h=innerHeight,dt=J.step(rdt);T+=rdt;dim=Math.max(0,dim-rdt*.8);x.clearRect(0,0,w,h);J.begin(x,w,h);
  if(wave>=0){wave+=rdt*5;for(let i=0;i<5;i++)if(wave>i&&wave<i+.3)glow[i]=Math.max(glow[i],.7);if(wave>6)wave=-1}
  far.forEach(f=>{f.y-=f.v*rdt;if(f.y<-.1)f.y=1.1;const fx=f.x*w+Math.sin(T*.5+f.p)*14,fy=f.y*h;x.save();x.globalAlpha=.22;x.globalCompositeOperation='lighter';const fg=x.createRadialGradient(fx,fy,0,fx,fy,40*f.s*2);fg.addColorStop(0,f.c+'aa');fg.addColorStop(1,f.c+'00');x.fillStyle=fg;x.beginPath();x.arc(fx,fy,80*f.s,0,6.3);x.fill();x.restore()});

  stars.forEach(s=>{x.fillStyle='rgba(255,233,201,'+(.3+.4*Math.sin(T*1.4+s.p))+')';x.beginPath();x.arc(s.x*w,s.y*h,s.s,0,6.3);x.fill()});
  tm+=dt;if(st==='show'){while(q.length&&tm>=q[0].t){const e=q.shift();if(e.end){st='input';say('Your turn');pi=0}else light(e.i)}}
  if(st==='wait'&&tm>.9)play();
  glow=glow.map(g=>Math.max(0,g-dt*1.5));
  const sh=x.createRadialGradient(w/2,h*1.05,0,w/2,h*1.05,h*.6);sh.addColorStop(0,'rgba(255,140,80,.25)');sh.addColorStop(1,'rgba(255,140,80,0)');x.fillStyle=sh;x.fillRect(0,0,w,h);
  for(let i=0;i<5;i++)lantern(i);
  x.fillStyle='#ffe9c9';x.font='italic 72px Is,serif';x.textAlign='center';if(round!==shown){shown=round;rp=0}rp=Math.min(1,rp+rdt*4);const rs=1+.35*(1-ease.out(rp))*Math.sin(rp*3.14);x.save();x.translate(w*.5,h*.22);x.scale(rs,rs);x.shadowColor='#ffb066';x.shadowBlur=18;x.fillText(st==='title'?'':round||'',0,0);x.restore();
  if(dim>0){x.fillStyle='rgba(20,0,10,'+dim*.35+')';x.fillRect(-50,-50,w+100,h+100)}
  J.draw(x);J.end(x);bloom(c,x,.5)});
function start(){seq=[];round=0;glow=[0,0,0,0,0];$('#title').classList.add('hide');$('#over').classList.add('hide');setTimeout(play,350)}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;tap(e.clientX,e.clientY)});
window.__g={get st(){return st},get round(){return round},get seq(){return seq},tap:i=>{const p=pos(i);tap(p.x,p.y)},start};
