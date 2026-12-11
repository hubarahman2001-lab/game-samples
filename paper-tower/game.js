// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
import {Juice,ease,bloom} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();
const COL=['#ff8a5c','#ffc65c','#ff6f91','#7be0b4','#6ec1ff','#b79cff'],H=34,MAXW=()=>Math.min(innerWidth*.6,250);
const SKY=[[0,[28,107,115],[10,43,54]],[10,[60,70,150],[20,22,70]],[26,[44,30,96],[11,10,36]],[48,[14,10,34],[2,2,10]]];
let st='title',S=[],cut=[],fx=[],cam=0,cur,dir=1,score=0,combo=0,best=store.get('pt-best'),t0=0,time=0,sh=0;
const stars=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),s:Math.random()*1.6+.4,p:Math.random()*6}));
const clouds=Array.from({length:6},(_,i)=>({x:Math.random(),y:.15+Math.random()*.5,w:90+Math.random()*120,v:.004+Math.random()*.006}));
const W=()=>innerWidth,Y0=()=>innerHeight*.78,sy=i=>Y0()-(i*H-cam)-H;
function reset(){const w=MAXW();S=[{x:W()/2-w/2,w,lt:9}];cut=[];fx=[];J.p=[];cam=0;score=0;combo=0;$('#sc').textContent='';next()}
function next(){const p=S[S.length-1];dir=-dir;cur={x:dir>0?-p.w*.3:W()-p.w*.7,w:p.w,v:dir,tr:[]}}
function pop(){const e=$('#sc');e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
function drop(){
  if(st!=='play'||!cur)return;const p=S[S.length-1],i=S.length,h=innerHeight;
  const l=Math.max(cur.x,p.x),r=Math.min(cur.x+cur.w,p.x+p.w),ov=r-l,y=sy(i);
  if(ov<=0){cut.push({x:cur.x,w:cur.w,i,vy:0,vx:cur.v*50,rot:0,vr:cur.v*2});cur=null;st='dead';t0=0;J.fb('large',W()/2,y+H/2,'#ff6f6f');tone(110,.5,'sawtooth',.08,.4);return}
  const per=Math.abs(cur.x-p.x)<6;
  if(per){S.push({x:p.x,w:Math.min(p.w+5,MAXW()),lt:0});combo++;const k=COL[i%6];J.burst(p.x+p.w/2,y,{n:18,col:[k,'#ffe08a','#fff'],speed:240,rect:1,g:420,life:.9,spread:3.2,angle:-1.57,size:5});J.ring(p.x+p.w/2,y+H/2,{col:'#ffe9b0',r1:p.w*.7,life:.5,w:5});J.add(.18);
    tone(520+Math.min(combo,12)*55,.28,'triangle',.09);tone(1040+Math.min(combo,12)*110,.2,'sine',.04);
    J.text(p.x+p.w/2,y-24,combo>2?'Flawless x'+combo:'Perfect',{col:'#ffd27a',size:26,font:'Fraunces,serif'});if(combo%5===0){J.fb('large',W()/2,y,'#ffd27a')}}
  else{combo=0;S.push({x:l,w:ov,lt:0});const k=COL[i%6];J.burst(l+ov/2,y+H/2,{n:6,col:k,speed:100,g:300,rect:1,life:.6,size:4});J.add(.14);
    if(cur.x<p.x)cut.push({x:cur.x,w:p.x-cur.x,i,vy:0,vx:-40,rot:0,vr:-3});else cut.push({x:p.x+p.w,w:cur.x+cur.w-p.x-p.w,i,vy:0,vx:40,rot:0,vr:3});tone(300,.12,'triangle',.08)}
  score++;$('#sc').textContent=score;pop();next()}
function slab(px,py,w,i,a=1,sqz=1,rot=0){x.save();x.globalAlpha=a;if(rot){x.translate(px+w/2,py+H/2);x.rotate(rot);x.translate(-w/2,-H/2);px=0;py=0}else if(sqz!==1){x.translate(px+w/2,py+H);x.scale(1/sqz*(1+(1-sqz)*.6),sqz);x.translate(-w/2,-H);px=0;py=0}
 x.fillStyle='rgba(5,25,32,.32)';x.beginPath();x.roundRect(px,py+6,w,H-4,5);x.fill();x.fillStyle=COL[i%6];x.beginPath();x.roundRect(px,py,w,H-2,5);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.fillRect(px+3,py+2,w-6,4);x.fillStyle='rgba(0,0,0,.13)';x.fillRect(px,py+H-9,w,7);x.restore()}
function over(){st='over';const nb=score>best;if(nb){best=score;store.set('pt-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best tower.':'Best: '+best;$('#over').classList.remove('hide')}
function skyAt(v){let a=SKY[0],b=SKY[0];for(let i=0;i<SKY.length-1;i++)if(v>=SKY[i][0]){a=SKY[i];b=SKY[i+1]}const k=Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0]||1)));const m=(p,q)=>p.map((u,j)=>Math.round(u+(q[j]-u)*k));return[m(a[1],b[1]),m(a[2],b[2])]}
loop(rdt=>{const w=W(),h=innerHeight,dt=J.step(rdt);time+=rdt;sh+=(score-sh)*Math.min(1,rdt*1.5);
 const tgt=Math.max(0,(S.length-5)*H);cam+=(tgt-cam)*Math.min(1,rdt*4);
 if(st==='play'&&cur){const sp=150+Math.min(score,40)*7;cur.x+=cur.v*sp*dt;if(cur.x<-cur.w*.3)cur.v=1;if(cur.x+cur.w>w+cur.w*.3)cur.v=-1;cur.tr.push([cur.x,performance.now()]);cur.tr=cur.tr.filter(q=>performance.now()-q[1]<180)}
 if(st==='dead'){t0+=rdt;if(t0>1)over()}
 const[top,bot]=skyAt(sh),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgb(${top})`);g.addColorStop(1,`rgb(${bot})`);x.fillStyle=g;x.fillRect(0,0,w,h);
 const sa=Math.max(0,Math.min(1,(sh-6)/16));if(sa>0)for(const s of stars){x.globalAlpha=sa*(.4+.6*Math.sin(time*2+s.p)**2);x.fillStyle='#fff';x.beginPath();x.arc(s.x*w,((s.y*h*1.3+cam*.12*s.s)%(h*1.3))-h*.15,s.s,0,6.3);x.fill()}
 const ca=Math.max(0,1-sh/22);if(ca>0)for(const q of clouds){q.x=(q.x+q.v*rdt)%1.3;x.globalAlpha=.1*ca;x.fillStyle='#fff';const cx=q.x*w-w*.15,cy=q.y*h+cam*.15;x.beginPath();x.ellipse(cx,cy,q.w,q.w*.22,0,0,6.3);x.ellipse(cx+q.w*.4,cy-q.w*.08,q.w*.6,q.w*.2,0,0,6.3);x.fill()}
 x.globalAlpha=1;if(sh>30){const mg=x.createRadialGradient(w*.78,h*.18,0,w*.78,h*.18,90);mg.addColorStop(0,'rgba(255,245,210,.9)');mg.addColorStop(.25,'rgba(255,245,210,.25)');mg.addColorStop(1,'rgba(255,245,210,0)');x.fillStyle=mg;x.fillRect(0,0,w,h)}
 J.begin(x,w,h);
 S.forEach((s,i)=>{s.lt+=rdt;const y=sy(i);if(y>h+H||y<-H*2)return;const lt=Math.min(1,s.lt/.5),yo=-(1-ease.out(Math.min(1,s.lt/.18)))*22,sq=.78+.22*ease.elastic(lt),sw=i>4?Math.sin(time*1.4+i*.35)*Math.min(5,i*.09):0;slab(s.x+sw,y+yo,s.w,i,1,s.lt<.5?sq:1)});
 if(cur&&st==='play'){cur.tr.forEach((q,k)=>slab(q[0],sy(S.length),cur.w,S.length,.08+k/cur.tr.length*.06));slab(cur.x,sy(S.length),cur.w,S.length);x.fillStyle='rgba(255,255,255,.07)';const tp=S[S.length-1];x.fillRect(tp.x,sy(S.length)+H,tp.w,h)}
 cut=cut.filter(q=>{q.vy+=1500*rdt;q.y=(q.y??sy(q.i));q.y+=q.vy*rdt;q.x+=q.vx*rdt;q.rot+=q.vr*rdt;slab(q.x,q.y,q.w,q.i,Math.max(0,1-q.vy/1500),1,q.rot);return q.y<h+100});
 J.draw(x);J.end(x);bloom(c,x,.3)});
function start(){reset();st='play';$('#sc').textContent=0;$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;drop()});
addEventListener('keydown',e=>{if(e.code==='Space'){st==='play'?drop():st==='title'&&start()}});
reset();cur=null;window.__g={get gap(){return cur?S[S.length-1].x-cur.x:999},get st(){return st},get score(){return score},drop,start};
