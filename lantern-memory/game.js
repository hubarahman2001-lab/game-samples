// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
const c=$('#c'),x=c.getContext('2d');fit(c);
const L=[{c:'#ff5d5d',f:262},{c:'#ffa63d',f:294},{c:'#ffe066',f:330},{c:'#5de0a0',f:392},{c:'#6bb8ff',f:440}];
let st='title',seq=[],pi=0,glow=[0,0,0,0,0],round=0,best=store.get('lm-best'),tm=0,q=[],emb=[];
const pos=i=>{const w=innerWidth,h=innerHeight,cw=w/3,ox=i<3?cw*(i+.5):cw*(i-3+1),oy=i<3?h*.4:h*.66;return{x:ox,y:oy+Math.sin(performance.now()/900+i*1.7)*7,s:Math.min(cw*.62,92)}};
const say=t=>$('#msg').textContent=t;
function light(i,t=.55){glow[i]=1;tone(L[i].f,t,'sine',.1);for(let k=0;k<6;k++){const p=pos(i);emb.push({x:p.x,y:p.y,vx:(Math.random()-.5)*40,vy:-30-Math.random()*50,t:0,c:L[i].c})}}
function play(){st='show';pi=0;say('Watch');seq.push(Math.floor(Math.random()*5));q=[];const gap=Math.max(.32,.62-round*.02);seq.forEach((s,k)=>q.push({t:.9+k*gap,i:s}));tm=0;q.push({t:.9+seq.length*gap+.2,end:1})}
function fail(){st='dead';tone(120,.7,'sawtooth',.08,.5);say('Missed one');setTimeout(()=>{const nb=round>best;if(nb){best=round;store.set('lm-best',best)}$('#fs').textContent=round;$('#fb').textContent=nb?'A new best glow.':'Best: '+best;$('#over').classList.remove('hide');st='over'},800)}
function tap(px,py){if(st!=='input')return;for(let i=0;i<5;i++){const p=pos(i);if(Math.hypot(px-p.x,py-p.y)<p.s*.95){light(i,.4);if(i===seq[pi]){pi++;if(pi===seq.length){round++;st='wait';tm=0;say('Round '+round)}}else fail();return}}}
function lantern(i){const p=pos(i),g=glow[i],s=p.s,w=s*.62,h=s*.9;x.save();x.translate(p.x,p.y);
  x.strokeStyle='#ffffff55';x.lineWidth=1.5;x.beginPath();x.moveTo(0,-h-60);x.lineTo(0,-h*.6);x.stroke();
  const gl=x.createRadialGradient(0,0,0,0,0,s*(1.1+g*1.3));gl.addColorStop(0,L[i].c+(g>.05?'cc':'33'));gl.addColorStop(1,L[i].c+'00');x.globalAlpha=.35+g*.65;x.fillStyle=gl;x.beginPath();x.arc(0,0,s*(1.1+g*1.3),0,6.3);x.fill();x.globalAlpha=1;
  x.fillStyle='#2b1030';x.beginPath();x.roundRect(-w*.5,-h*.62,w,10,4);x.fill();x.beginPath();x.roundRect(-w*.5,h*.52,w,10,4);x.fill();
  const bd=x.createLinearGradient(0,-h*.55,0,h*.55);bd.addColorStop(0,mix(L[i].c,g));bd.addColorStop(1,mix(L[i].c,g*.8));x.fillStyle=bd;x.globalAlpha=.55+g*.45;x.beginPath();x.ellipse(0,0,w*.55,h*.55,0,0,6.3);x.fill();x.globalAlpha=1;
  x.strokeStyle='#2b103088';x.lineWidth=2;for(const k of[-.5,0,.5]){x.beginPath();x.ellipse(0,0,w*.55*Math.abs(k)+.1,h*.55,0,0,6.3);x.stroke()}
  x.strokeStyle='#ffd9a0';x.lineWidth=2;x.beginPath();x.moveTo(0,h*.62);x.lineTo(0,h*.62+22);x.stroke();x.fillStyle='#ffd9a0';x.beginPath();x.arc(0,h*.62+26,4,0,6.3);x.fill();x.restore()}
const mix=(hex,g)=>{const n=parseInt(hex.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255,k=.45+g*.55;return`rgb(${Math.min(255,r*k+g*60)|0},${Math.min(255,gg*k+g*60)|0},${Math.min(255,b*k+g*60)|0})`};
const stars=Array.from({length:60},()=>({x:Math.random(),y:Math.random()*.7,s:Math.random()*1.5+.3,p:Math.random()*6}));
loop(dt=>{const w=innerWidth,h=innerHeight;x.clearRect(0,0,w,h);
  stars.forEach(s=>{x.fillStyle='rgba(255,233,201,'+(.3+.4*Math.sin(performance.now()/700+s.p))+')';x.beginPath();x.arc(s.x*w,s.y*h,s.s,0,6.3);x.fill()});
  tm+=dt;if(st==='show'){while(q.length&&tm>=q[0].t){const e=q.shift();if(e.end){st='input';say('Your turn');pi=0}else light(e.i)}}
  if(st==='wait'&&tm>.9)play();
  glow=glow.map(g=>Math.max(0,g-dt*1.5));
  const sh=x.createRadialGradient(w/2,h*1.05,0,w/2,h*1.05,h*.6);sh.addColorStop(0,'rgba(255,140,80,.25)');sh.addColorStop(1,'rgba(255,140,80,0)');x.fillStyle=sh;x.fillRect(0,0,w,h);
  for(let i=0;i<5;i++)lantern(i);
  x.fillStyle='#ffe9c9';x.font='italic 72px Is,serif';x.textAlign='center';x.fillText(st==='title'?'':round||'',w*.5,h*.22);
  emb=emb.filter(e=>{e.t+=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;x.fillStyle=e.c;x.globalAlpha=Math.max(0,1-e.t*1.2);x.beginPath();x.arc(e.x,e.y,2.2,0,6.3);x.fill();x.globalAlpha=1;return e.t<.9})});
function start(){seq=[];round=0;glow=[0,0,0,0,0];$('#title').classList.add('hide');$('#over').classList.add('hide');setTimeout(play,350)}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;tap(e.clientX,e.clientY)});
window.__g={get st(){return st},get round(){return round},get seq(){return seq},tap:i=>{const p=pos(i);tap(p.x,p.y)},start};
