// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,noise,store,loop} from '../shared/kit.js';
import {STAGES,stage,fighter} from './draw.js';
import {Juice,ease,bloom} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();let lastB='',cp=1,lowT=0;
const WH=l=>({...l,gi:'#fff',gi2:'#fff',belt:'#fff',pants:'#fff',pants2:'#fff',skin:'#fff',hair:'#fff',scarf:'#fff'}),TI=l=>({...l,gi:l.scarf,gi2:l.scarf,belt:l.scarf,pants:l.scarf,pants2:l.scarf,skin:l.scarf,hair:l.scarf});
const SX=v=>v*s,SY=v=>gy-v*s;
const touch=matchMedia('(pointer:coarse)').matches||innerWidth<700||/touch=1/.test(location.search);if(touch)document.body.classList.add('touch');
const REN={name:'REN',gi:'#f2ece0',gi2:'#d9d0c0',belt:'#1d1d26',pants:'#2b3a67',pants2:'#1d2748',skin:'#e8b58b',hair:'#1b1220',hs:0,scarf:'#ff5a3c'};
const FOES=[
 {name:'KOGA',look:{gi:'#3a2a52',gi2:'#2a1d3d',belt:'#ffb23c',pants:'#1c1427',pants2:'#120d1a',skin:'#d99a70',hair:'#e8e2d0',hs:2,scarf:'#b46bff'},ai:{react:.34,aggr:.5,block:.22,spd:84},st:0},
 {name:'MIYU',look:{gi:'#1f6b5e',gi2:'#154a41',belt:'#f2ece0',pants:'#123a34',pants2:'#0c2824',skin:'#f0c29a',hair:'#10201c',hs:1,scarf:'#7bffd0'},ai:{react:.24,aggr:.66,block:.38,spd:98},st:1},
 {name:'RAIJIN',look:{gi:'#7d1b14',gi2:'#561009',belt:'#16100f',pants:'#2a1210',pants2:'#1b0a08',skin:'#b97a55',hair:'#ff7a2a',hs:0,scarf:'#ffd23c'},ai:{react:.15,aggr:.84,block:.5,spd:112},st:2}];
const G=1500,ATK={punch:{w:.07,a:.09,r:.13,dmg:7,reach:46,hs:.3,kb:130},kick:{w:.13,a:.1,r:.2,dmg:11,reach:62,hs:.42,kb:220},special:{w:.28,a:.05,r:.3,dmg:14}};
let st='title',fi=0,pw=0,ew=0,round=1,timer=60,phase='intro',pt=0,stop=0,ts=1,shake=0,banner='',bt=0,time=0,fx=[],pr=[],P,E,ai,keys={},combo={n:0,t:0,who:null},L=420,s=1,gy=600;
const mk=(look,xx,face)=>({look,x:xx,y:0,vy:0,vx:0,face,hp:100,meter:0,st:'idle',t:0,at:null,hs:0,kb:0,seed:Math.random()*6,wp:0,ext:0,done:0,ko:0});
function layout(){const w=innerWidth,h=innerHeight,pad=document.body.classList.contains('touch')?196:40;gy=h-pad-18;s=Math.min(w/310,gy/300);L=w/s}
function setup(){layout();P=mk(REN,L*.3,1);E=mk(FOES[fi].look,L*.7,-1);ai={think:.5,cd:1,intent:'wait',fire:0};pr=[];fx=[];phase='intro';pt=0;timer=60;banner='ROUND '+round;bt=0;tone(220,.3,'sawtooth',.05)}
function spark(px,py,col,n=8,sp=160){J.burst(SX(px),SY(py),{n,col,speed:sp*s*1.1,life:.45,size:4*s,g:260*s})}
function start(){document.body.classList.remove('titling');fi=0;pw=ew=0;round=1;setup();st='play';$('#title').classList.add('hide');$('#over').classList.add('hide')}
function attack(f,type){if(f.at||f.hs>0||f.st==='ko')return;if(type==='special'){if(f.meter<50||f.y>0)return;f.meter-=50}f.at={type,t:0,hit:0,sp:0};f.st=type;f.vx=0;if(type!=='special')noise(.08,.07,3000)}
function hurt(o,f,dmg,kind,px,py){const front=(f.x-o.x)*o.face>0;
 if(o.st==='block'&&front&&o.y===0){o.hp-=dmg*.1;o.kb=-o.face*110;o.meter=Math.min(100,o.meter+3);spark(px,py,'#8fd0ff',8,140);J.ring(SX(px),SY(py),{col:'#8fd0ff',r1:34*s,life:.3,w:3});J.add(.12);tone(180,.08,'square',.05);noise(.05,.1,900);J.hold(.03);return}
 const sc=1-.08*Math.min(5,combo.who===f?combo.n:0);dmg*=sc;o.hp-=dmg;o.hs=kind==='punch'?.3:.42;o.st='hit';o.at=null;o.kb=f.face*(ATK[kind]?.kb||200);if(o.y>0)o.vy=Math.max(o.vy,180);
 f.meter=Math.min(100,f.meter+dmg*1.3);o.meter=Math.min(100,o.meter+dmg*.7);
 if(combo.who===f&&combo.t>0)combo.n++;else combo.n=1;combo.who=f;combo.t=1.1;
 o.fl=.14;const X=SX(px),Y=SY(py),big=kind!=='punch';if(kind==='special')J.fb('large',X,Y,'#ff9a4d');else{J.hold(big?.085:.055);J.add(big?.55:.32);J.zoom=big?.035:.015;J.ring(X,Y,{col:'#ffe3a0',r1:(big?70:48)*s,life:.3,w:5});J.burst(X,Y,{n:big?16:10,col:['#ffd27a','#fff','#ff9a4d'],speed:300*s,life:.4,size:4*s,g:200*s});for(let i=0;i<6;i++)J.burst(X,Y,{n:1,col:'#fff',speed:520*s,life:.18,size:3*s,rect:1,drag:.9,glow:false})}
 J.text(X,Y-26*s,combo.n>1?combo.n+' HIT':(big?'CRUSH':'HIT'),{col:big?'#ffcf5a':'#fff1dc',size:(big?24:19)*s,font:'Bungee,sans-serif',life:.55});cp=0;noise(.12,.22,kind==='kick'?1400:2200);tone(kind==='kick'?90:120,.12,'square',.1,.5);
 if(o.hp<=0){o.hp=0;o.st='ko';o.t=0;o.vy=260;o.kb=f.face*260;ts=.35;J.fb('large',SX(px),SY(py),'#ffcf5a');J.zoom=.09;bt=0;banner='K.O.';phase='ko';pt=0;tone(70,.9,'sawtooth',.1,.3)}}
function upd(f,o,inp,dt){
 f.ext=0;
 if(f.st==='ko'){f.t+=dt;f.x+=f.kb*dt;f.kb*=Math.pow(.02,dt);f.vy-=G*dt;f.y+=f.vy*dt;if(f.y<0){f.y=0;f.vy=0}return clampx(f)}
 if(f.hs>0){f.hs-=dt;f.x+=f.kb*dt;f.kb*=Math.pow(.01,dt);if(f.hs<=0){f.hs=0;if(f.st==='hit')f.st='idle'}}
 else if(f.at){const a=ATK[f.at.type];f.at.t+=dt;const T=f.at.t;
   f.ext=T<a.w?-.35*(T/a.w):T<a.w+a.a?-.35+1.35*((T-a.w)/a.a):1-(T-a.w-a.a)/a.r;
   if(T>=a.w&&T<a.w+a.a&&!f.at.hit){
     if(f.at.type==='special'){if(!f.at.sp){f.at.sp=1;pr.push({x:f.x+f.face*20,h:f.y+52,vx:f.face*300,own:f,life:2});J.ring(SX(f.x+f.face*20),SY(f.y+52),{col:'#ffcf5a',r1:60*s,life:.35,w:5});J.burst(SX(f.x+f.face*20),SY(f.y+52),{n:14,col:['#ffcf5a','#ff7a2a'],speed:200*s,angle:f.face>0?0:3.14,spread:1.4,life:.4,size:5*s});J.add(.2);tone(300,.4,'sawtooth',.08,2.2)}}
     else{const dx=(o.x-f.x)*f.face;if(dx>-4&&dx<a.reach&&Math.abs(o.y-f.y)<60&&o.st!=='ko'){f.at.hit=1;hurt(o,f,a.dmg,f.at.type,f.x+f.face*Math.min(a.reach,dx),f.y+(f.at.type==='kick'?30:56))}}}
   if(T>=a.w+a.a+a.r){f.at=null;f.st=f.y>0?'jump':'idle'}}
 else{const gr=f.y===0;
   if(inp.block&&gr){f.st='block';f.vx=0}
   else{f.vx=inp.dir*(f.spd||96);f.st=gr?(inp.dir?'walk':'idle'):'jump';if(gr)f.wp+=Math.abs(f.vx)*dt*.1;if(inp.jump&&gr){f.vy=560;f.st='jump';J.burst(SX(f.x),gy,{n:5,col:'#d8c9b0',speed:70*s,life:.4,size:4*s,angle:-1.57,spread:3.1,glow:false})}if(gr&&f.vx&&Math.random()<.12)J.burst(SX(f.x-f.face*8),gy-2,{n:1,col:'#cdbfa8',speed:30*s,life:.4,size:4*s,spread:2,angle:-1.57,glow:false})}
   if(inp.punch)attack(f,'punch');else if(inp.kick)attack(f,'kick');else if(inp.special)attack(f,'special')}
 if(f.hs<=0&&!f.at||f.at&&f.y>0)f.x+=(f.at?0:f.vx)*dt;
 if(f.y>0||f.vy>0){f.vy-=G*dt;f.y+=f.vy*dt;if(f.y<=0){f.y=0;f.vy=0;if(f.st==='jump')f.st='idle';J.burst(SX(f.x),gy,{n:7,col:'#d8c9b0',speed:90*s,life:.5,size:5*s,angle:-1.57,spread:3.1,glow:false,g:-20,drag:.93})}}
 if(f.y===0&&!f.at&&f.hs<=0)f.face=o.x>=f.x?1:-1;
 clampx(f)}
function clampx(f){let a=16,b=L-16;if(f.st==='ko'){if(f.face>0)a=96;else b=L-96}f.x=Math.max(a,Math.min(b,f.x))}
function sep(a,b){if(a.y>20||b.y>20)return;const d=b.x-a.x;if(Math.abs(d)<26){const p=(26-Math.abs(d))/2*Math.sign(d||1);a.x-=p;b.x+=p;clampx(a);clampx(b)}}
function aiInput(dt){const i={dir:0},d=Math.abs(P.x-E.x),dir=P.x>E.x?1:-1;ai.think-=dt;ai.cd-=dt;const A=FOES[fi].ai;E.spd=A.spd;
 if(ai.think<=0){ai.think=A.react*(.6+Math.random()*.8);const r=Math.random();
   if(P.at&&d<80&&r<A.block)ai.intent='block';
   else if(d>120&&P.meter<0)ai.intent='wait';
   else if(d>70)ai.intent=r<.88?'approach':(r<.94?'wait':'jump');
   else if(ai.cd<=0&&r<A.aggr){ai.intent=['punch','punch','kick','kick','special'][Math.random()*(E.meter>=50?5:4)|0];ai.cd=.5+(1-A.aggr)*1.4}
   else ai.intent=r<.55?'wait':r<.75?'retreat':r<.88?'block':'approach';
   if(d>95&&d<210&&E.meter>=50&&r<.4)ai.intent='special'}
 const it=ai.intent;if(it==='approach')i.dir=dir;if(it==='retreat')i.dir=-dir;if(it==='block')i.block=1;if(it==='jump'){i.jump=1;i.dir=dir;ai.intent='wait'}
 if(it==='punch'||it==='kick'||it==='special'){if(d<62||it==='special'){i[it]=1;ai.intent='wait'}else i.dir=dir}
 return i}
function pInput(){const k=keys;return{dir:(k.right?1:0)-(k.left?1:0),jump:k.up,punch:k.punch&&(k.punch=0,1),kick:k.kick&&(k.kick=0,1),special:k.special&&(k.special=0,1),block:k.block}}
function endRound(win){if(win==='p')pw++;else if(win==='e')ew++;setTimeout(()=>{},0);phase='end';pt=0;bt=0;banner=win==='p'?'YOU WIN':win==='e'?'YOU LOSE':'DRAW';if(win==='p')P.st='win'}
function nextRound(){if(pw>=2){if(fi>=2){fin(true);return}fi++;pw=ew=0;round=1;setup();return}if(ew>=2){fin(false);return}round++;setup()}
function fin(win){st='over';$('#fs').textContent=win?'Champion':'Defeated';$('#fb').textContent=win?'All three fighters beaten.':'Lost to '+FOES[fi].name+'. Try again.';$('#retry').textContent=win?'Fight again':'Rematch';$('#over').classList.remove('hide');window.__win=win}
function retry(){if(window.__win){start()}else{pw=ew=0;round=1;setup();st='play';$('#over').classList.add('hide')}}
function hud(w){const bw=Math.min(w*.4,230),y=22;
 const bar=(px,dirn,f,name,wins)=>{x.save();x.translate(px,y);x.scale(dirn,1);x.transform(1,0,-.25,1,0,0);x.fillStyle='#000a';x.fillRect(0,0,bw,20);const hp=Math.max(0,f.hp)/100,g=x.createLinearGradient(0,0,bw,0);g.addColorStop(0,'#ffcf5a');g.addColorStop(1,hp<.3?'#ff3b2f':'#ff7a2a');x.fillStyle=g;x.fillRect(2,2,(bw-4)*hp,16);x.fillStyle='#ffffff30';x.fillRect(2,2,(bw-4)*hp,5);
  x.fillStyle='#000a';x.fillRect(6,24,bw*.7,7);x.fillStyle=f.meter>=50?'#7be8ff':'#4aa3c9';x.fillRect(7,25,(bw*.7-2)*f.meter/100,5);x.restore();
  x.font='15px Bg';x.fillStyle='#fff1dc';x.textAlign=dirn>0?'left':'right';x.fillText(name,px+dirn*6,y+52);
  for(let i=0;i<2;i++){x.fillStyle=i<wins?'#ffcf5a':'#ffffff30';x.beginPath();x.arc(px+dirn*(bw*.82-i*16),y+40,5,0,6.3);x.fill()}};
 bar(14,1,P,'REN',pw);bar(w-14,-1,E,FOES[fi].name,ew);
 x.textAlign='center';x.font='30px Bg';x.fillStyle='#fff1dc';x.shadowColor='#000';x.shadowBlur=6;x.fillText(Math.ceil(timer),w/2,y+30);x.shadowBlur=0;x.font='12px Bg';x.fillStyle='#ffffffaa';x.fillText('FIGHT '+(fi+1)+'/3',w/2,y+50)}
loop(rdt=>{const w=innerWidth,h=innerHeight;if(x.canvas.width!==Math.floor(w*Math.min(devicePixelRatio||1,2)))layout();layout();time+=rdt;
 if(!P)setup();
 let dt=J.step(rdt)*ts;
 if(st==='play'){
  pt+=dt;if(phase==='intro'){bt+=dt;banner=pt<1.1?'ROUND '+round:'FIGHT!';if(pt>1.9){phase='fight';bt=0;banner=''}}
  if(phase==='fight'||phase==='ko'||phase==='end'){const live=phase==='fight';
   upd(P,E,live?pInput():{dir:0},dt);upd(E,P,live?aiInput(dt):{dir:0},dt);sep(P,E);
   if(live){timer-=dt;if(timer<=0){timer=0;endRound(P.hp>E.hp?'p':E.hp>P.hp?'e':'d')}}
   if(phase==='ko'){if(pt>1.6){ts=1;endRound(P.hp<=0?'e':'p')}}
   if(phase==='end'&&pt>2.4)nextRound()}
  pr=pr.filter(p=>{p.x+=p.vx*dt;if(dt>0)J.burst(SX(p.x),SY(p.h),{n:2,col:['#ffcf5a','#ff7a2a'],speed:30*s,life:.35,size:7*s,drag:.9});p.life-=dt;const o=p.own===P?E:P;if(o.st!=='ko'&&Math.abs(p.x-o.x)<16&&Math.abs(p.h-(o.y+50))<40){hurt(o,p.own,14,'special',p.x,p.h);return false}return p.life>0&&p.x>-20&&p.x<L+20});
  if(combo.t>0){combo.t-=dt;if(combo.t<=0)combo.n=0}
  }
 x.setTransform(1,0,0,1,0,0);const d=Math.min(devicePixelRatio||1,2);x.setTransform(d,0,0,d,0,0);
 J.begin(x,w,h);
 stage(x,w,h,gy,s,STAGES[FOES[fi].st],time);
 if(P){for(const f of[P,E]){if(f.at&&f.ext>.35&&dt>0)(f.gh=f.gh||[]).push({...f,look:TI(f.look),life:.16});f.gh=(f.gh||[]).filter(g=>(g.life-=rdt)>0);for(const g of f.gh){x.globalAlpha=g.life*2.2;fighter(x,g,s,gy,time)}x.globalAlpha=1}
  fighter(x,P,s,gy,time);fighter(x,E,s,gy,time);for(const f of[P,E])if(f.fl>0){f.fl-=rdt;x.globalAlpha=Math.min(.9,f.fl*9);fighter(x,{...f,look:WH(f.look)},s,gy,time);x.globalAlpha=1}
  for(const p of pr){const X=p.x*s,Y=gy-p.h*s,gl=x.createRadialGradient(X,Y,0,X,Y,30*s);gl.addColorStop(0,'#fff');gl.addColorStop(.3,'#ffcf5a');gl.addColorStop(1,'#ff5a3c00');x.fillStyle=gl;x.beginPath();x.arc(X,Y,30*s,0,6.3);x.fill();for(let i=1;i<6;i++){x.fillStyle='rgba(255,140,60,'+(.5-i*.08)+')';x.beginPath();x.arc(X-Math.sign(p.vx)*i*10*s,Y,(12-i*1.6)*s,0,6.3);x.fill()}}
  J.draw(x);J.end(x);
  if(P.hp<30&&P.hp>0&&st==='play'){lowT+=rdt;const vg=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(255,0,0,0)');vg.addColorStop(1,'rgba(255,30,20,'+(.22+.14*Math.sin(lowT*6))+')');x.fillStyle=vg;x.fillRect(0,0,w,h)}
  x.save();if(st!=='title')hud(w);
  cp=Math.min(1,cp+rdt*5);if(combo.n>1&&combo.t>0){const cs=1+.5*(1-ease.out(cp));x.save();x.translate(w/2,gy-170*s);x.rotate(-.05);x.scale(cs,cs);x.font='26px Bg';x.textAlign='center';x.fillStyle='#ffcf5a';x.shadowColor='#000';x.shadowBlur=6;x.fillText(combo.n+' HIT',0,0);x.restore()}
  if(banner!==lastB){lastB=banner;if(banner){J.add(banner==='FIGHT!'||banner==='K.O.'?.6:.25);if(banner==='FIGHT!')J.ring(w/2,gy*.45,{col:'#ffd9a0',r1:w*.6,life:.5,w:8})}}
  if(banner&&st==='play'){const k=Math.min(1,bt*5),sz=(banner.length>7?44:64)*(1+(1-ease.out(k))*.9);x.globalAlpha=k;x.font=sz+'px Bg';x.textAlign='center';x.lineWidth=7;x.strokeStyle='#a62a14';x.strokeText(banner,w/2,gy*.45);x.fillStyle='#ffd9a0';x.fillText(banner,w/2,gy*.45);x.globalAlpha=1}}
 x.restore();bloom(c,x,.38)});
const K={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyW:'up',ArrowUp:'up',KeyJ:'punch',KeyK:'kick',KeyL:'block',ShiftLeft:'block',KeyU:'special',Space:'special'};
addEventListener('keydown',e=>{const k=K[e.code];if(k){keys[k]=1;e.preventDefault()}});addEventListener('keyup',e=>{const k=K[e.code];if(k&&!(k==='punch'||k==='kick'||k==='special'))keys[k]=0;else if(k)keys[k]=0});
document.querySelectorAll('.pb').forEach(b=>{const k=b.dataset.k,on=e=>{e.preventDefault();keys[k]=1;b.classList.add('on')},off=e=>{keys[k]=0;b.classList.remove('on')};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,off))});
$('#go').onclick=start;$('#retry').onclick=retry;
document.fonts.load('20px Bg');
window.__g={get st(){return st},get ph(){return phase},get pw(){return pw},get ew(){return ew},get fi(){return fi},get P(){return P},get E(){return E},key:(k,v)=>keys[k]=v,start,get combo(){return combo.n}};
