// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
const c=$('#c'),x=c.getContext('2d');fit(c);
const COL=['#ff8a5c','#ffc65c','#ff6f91','#7be0b4','#6ec1ff','#b79cff'],H=34;
let st='title',S=[],cut=[],fx=[],cam=0,cur,dir=1,score=0,combo=0,best=store.get('pt-best'),t0=0;
const W=()=>innerWidth,Y0=()=>innerHeight*.78;
const sy=(i,cm=cam)=>Y0()-(i*H-cm)-H;
function reset(){const w=Math.min(W()*.6,250);S=[{x:W()/2-w/2,w}];cut=[];fx=[];cam=0;score=0;combo=0;$('#sc').textContent='';next()}
function next(){const p=S[S.length-1];dir=-dir;cur={x:dir>0?-p.w*.3:W()-p.w*.7,w:p.w,v:dir}}
function drop(){
  if(st!=='play'||!cur)return;const p=S[S.length-1],i=S.length;
  const l=Math.max(cur.x,p.x),r=Math.min(cur.x+cur.w,p.x+p.w),ov=r-l;
  if(ov<=0){cut.push({x:cur.x,w:cur.w,i,vy:0,vx:cur.v*40});cur=null;st='dead';t0=0;tone(110,.5,'sawtooth',.08,.4);return}
  if(Math.abs(cur.x-p.x)<6){S.push({x:p.x,w:Math.min(p.w+5,Math.min(W()*.6,250))});combo++;fx.push({i,t:0});tone(520+combo*60,.25,'triangle',.09);
    if(combo>1){const n=$('#nice');n.textContent=combo>3?'Flawless x'+combo:'Perfect';n.classList.remove('on');void n.offsetWidth;n.classList.add('on')}}
  else{combo=0;S.push({x:l,w:ov});if(cur.x<p.x)cut.push({x:cur.x,w:p.x-cur.x,i,vy:0,vx:-30});else cut.push({x:p.x+p.w,w:cur.x+cur.w-p.x-p.w,i,vy:0,vx:30});tone(300,.12,'triangle',.08)}
  score++;$('#sc').textContent=score;next();
}
function slab(px,py,w,i,a=1){x.globalAlpha=a;const k=COL[i%6];x.fillStyle='#0a2b36';x.globalAlpha=.3*a;x.beginPath();x.roundRect(px,py+6,w,H-4,5);x.fill();x.globalAlpha=a;x.fillStyle=k;x.beginPath();x.roundRect(px,py,w,H-2,5);x.fill();x.fillStyle='#fff';x.globalAlpha=.28*a;x.fillRect(px+3,py+2,w-6,4);x.globalAlpha=.12*a;x.fillStyle='#000';x.fillRect(px,py+H-9,w,7);x.globalAlpha=1}
function over(){st='over';const nb=score>best;if(nb){best=score;store.set('pt-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best tower.':'Best: '+best;$('#over').classList.remove('hide')}
loop(dt=>{
  const w=W(),h=innerHeight;x.clearRect(0,0,w,h);
  const tgt=Math.max(0,(S.length-5)*H);cam+=(tgt-cam)*Math.min(1,dt*4);
  if(st==='play'&&cur){const sp=150+Math.min(score,40)*7;cur.x+=cur.v*sp*dt;if(cur.x<-cur.w*.3)cur.v=1;if(cur.x+cur.w>w+cur.w*.3)cur.v=-1}
  if(st==='dead'){t0+=dt;if(t0>1)over()}
  S.forEach((s,i)=>{const y=sy(i);if(y<h+H&&y>-H)slab(s.x,y,s.w,i)});
  if(cur&&st==='play')slab(cur.x,sy(S.length),cur.w,S.length);
  cut=cut.filter(q=>{q.vy+=1500*dt;q.y=(q.y??sy(q.i));q.y+=q.vy*dt;q.x+=q.vx*dt;slab(q.x,q.y,q.w,q.i,Math.max(0,1-q.vy/1500));return q.y<h+100});
  fx=fx.filter(f=>{f.t+=dt;const s=S[f.i];if(!s)return false;x.strokeStyle='#fff6e5';x.globalAlpha=Math.max(0,.8-f.t*2);x.lineWidth=3;x.beginPath();x.roundRect(s.x-f.t*40,sy(f.i)-f.t*20,s.w+f.t*80,H-2+f.t*40,8);x.stroke();x.globalAlpha=1;return f.t<.4});
});
function start(){reset();st='play';$('#sc').textContent=0;$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;drop()});
addEventListener('keydown',e=>{if(e.code==='Space'){st==='play'?drop():st==='title'&&start()}});
reset();cur=null;window.__g={get gap(){return cur?S[S.length-1].x-cur.x:999},get st(){return st},get score(){return score},drop,start};
