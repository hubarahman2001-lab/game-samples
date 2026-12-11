// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,noise,store,loop} from '../shared/kit.js';
import {create,UNIT} from './view3d.js';
import {Juice,ease,bloom} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);$('#go').textContent='Loading…';
const view=await create($('#gl'));await view.load(['Knight','Barbarian','Mage','Skeleton_Warrior']);
const MODEL=['Barbarian','Mage','Rogue'],HP=[{hair:0xeae6f4,skin:0xe3b08c,eye:'#7a5cff',yaw:.85,outfit:0x6a3fd8,vrm:'Anime_Koga'},{hair:0x28b894,skin:0xf4cfa8,eye:'#2fd0a0',long:1,yaw:.85,outfit:0x16a58a,vrm:'Anime_Miyu'},{hair:0xff7a2a,skin:0xc98a62,eye:'#ffcf3c',yaw:.85,outfit:0xd02a1e,vrm:'Anime_Raijin'}],HREN={hair:0x2a1830,skin:0xf0c29a,eye:'#ff6a3c',yaw:-.85,outfit:0xf4e8d8,vrm:'Anime_Ren',cat:1};$('#go').textContent='Fight';const J=new Juice();let lastB='',cp=1,lowT=0;
const WH=l=>({...l,gi:'#fff',gi2:'#fff',belt:'#fff',pants:'#fff',pants2:'#fff',skin:'#fff',hair:'#fff',scarf:'#fff'}),TI=l=>({...l,gi:l.scarf,gi2:l.scarf,belt:l.scarf,pants:l.scarf,pants2:l.scarf,skin:l.scarf,hair:l.scarf});
const SX=v=>view.proj(v,60,L)[0],SY=v=>view.proj(L/2,v,L)[1];
const touch=matchMedia('(pointer:coarse)').matches||innerWidth<700||/touch=1/.test(location.search);if(touch)document.body.classList.add('touch');
const REN={name:'REN',gi:'#f2ece0',gi2:'#d9d0c0',belt:'#1d1d26',pants:'#2b3a67',pants2:'#1d2748',skin:'#e8b58b',hair:'#1b1220',hs:0,scarf:'#ff5a3c'};
const FOES=[
 {name:'KOGA',look:{gi:'#3a2a52',gi2:'#2a1d3d',belt:'#ffb23c',pants:'#1c1427',pants2:'#120d1a',skin:'#d99a70',hair:'#e8e2d0',hs:2,scarf:'#b46bff'},ai:{react:.34,aggr:.5,block:.22,spd:84},st:0},
 {name:'MIYU',look:{gi:'#1f6b5e',gi2:'#154a41',belt:'#f2ece0',pants:'#123a34',pants2:'#0c2824',skin:'#f0c29a',hair:'#10201c',hs:1,scarf:'#7bffd0'},ai:{react:.24,aggr:.66,block:.38,spd:98},st:1},
 {name:'RAIJIN',look:{gi:'#7d1b14',gi2:'#561009',belt:'#16100f',pants:'#2a1210',pants2:'#1b0a08',skin:'#b97a55',hair:'#ff7a2a',hs:0,scarf:'#ffd23c'},ai:{react:.15,aggr:.84,block:.5,spd:112},st:2}];
const G=1500,ATK={punch:{w:.07,a:.09,r:.13,dmg:7,reach:46,hs:.3,kb:130},kick:{w:.13,a:.1,r:.2,dmg:11,reach:62,hs:.42,kb:220},special:{w:.28,a:.05,r:.3,dmg:14}};
let st='title',fi=0,pw=0,ew=0,round=1,timer=60,phase='intro',pt=0,stop=0,ts=1,shake=0,banner='',bt=0,time=0,fx=[],pr=[],P,E,ai,keys={},combo={n:0,t:0,who:null},L=420,s=1,gy=600;
const mk=(look,xx,face)=>({look,x:xx,y:0,vy:0,vx:0,face,hp:100,meter:0,st:'idle',t:0,at:null,hs:0,kb:0,seed:Math.random()*6,wp:0,ext:0,done:0,ko:0});
function layout(){const w=innerWidth,h=innerHeight,pad=document.body.classList.contains('touch')?196:40;gy=h-pad-18;s=Math.min(w/250,gy/300);L=w/s}
let rigKey='';function setup(){layout();view.setStage(FOES[fi].st);{const k=FOES[fi].name;if(rigKey!==k){rigKey=k;view.setFighters('Knight',MODEL[fi],HREN,HP[fi])}}P=mk(REN,L*.3,1);E=mk(FOES[fi].look,L*.7,-1);ai={think:.5,cd:1,intent:'wait',fire:0};pr=[];fx=[];phase=round===1?'story':'intro';pt=0;timer=60;banner=round===1?'':'ROUND '+round;bt=0;tone(220,.3,'sawtooth',.05)}
function spark(px,py,col,n=8,sp=160){J.burst(SX(px),SY(py),{n,col,speed:sp*s*1.1,life:.45,size:4*s,g:260*s})}
function start(){document.body.classList.remove('titling');fi=0;pw=ew=0;round=1;setup();st='play';$('#title').classList.add('hide');$('#over').classList.add('hide')}
function attack(f,type){if(f.at||f.hs>0||f.st==='ko')return;if(type==='special'){if(f.meter<50||f.y>0)return;f.meter-=50}f.at={type,t:0,hit:0,sp:0};f.st=type;f.vx=0;if(type==='punch')view.fx('slash',f.x,f.y+30,f.face,L);else if(type==='kick')view.fx('spin',f.x,f.y+20,f.face,L);if(type!=='special')noise(.08,.07,3000)}
function hurt(o,f,dmg,kind,px,py){const front=(f.x-o.x)*o.face>0;
 if(o.st==='block'&&front&&o.y===0){view.fx('block',px,py,f.face,L);o.hp-=dmg*.1;o.kb=-o.face*110;o.meter=Math.min(100,o.meter+3);spark(px,py,'#8fd0ff',8,140);J.ring(SX(px),SY(py),{col:'#8fd0ff',r1:34*s,life:.3,w:3});J.add(.12);tone(180,.08,'square',.05);noise(.05,.1,900);J.hold(.03);return}
 const sc=1-.08*Math.min(5,combo.who===f?combo.n:0);dmg*=sc;o.hp-=dmg;o.hs=kind==='punch'?.3:.42;o.st='hit';o.at=null;o.kb=f.face*(ATK[kind]?.kb||200);if(o.y>0)o.vy=Math.max(o.vy,180);
 f.meter=Math.min(100,f.meter+dmg*1.3);o.meter=Math.min(100,o.meter+dmg*.7);
 if(combo.who===f&&combo.t>0)combo.n++;else combo.n=1;combo.who=f;combo.t=1.1;
 view.fx('hit',px,py,f.face,L,kind==='special'?0xff9a4d:0xffd9a0);o.fl=.14;const X=SX(px),Y=SY(py),big=kind!=='punch';if(kind==='special'){J.fb('large',X,Y,'#ff9a4d');imp={t:0,x:X,y:Y}}else{J.hold(big?.085:.055);J.add(big?.55:.32);J.zoom=big?.035:.015;J.ring(X,Y,{col:'#ffe3a0',r1:(big?70:48)*s,life:.3,w:5});J.burst(X,Y,{n:big?16:10,col:['#ffd27a','#fff','#ff9a4d'],speed:300*s,life:.4,size:4*s,g:200*s});for(let i=0;i<6;i++)J.burst(X,Y,{n:1,col:'#fff',speed:520*s,life:.18,size:3*s,rect:1,drag:.9,glow:false})}
 J.text(X,Y-26*s,combo.n>1?combo.n+' HIT':(big?'CRUSH':'HIT'),{col:big?'#ffcf5a':'#fff1dc',size:(big?24:19)*s,font:'Bungee,sans-serif',life:.55});cp=0;noise(.12,.22,kind==='kick'?1400:2200);tone(kind==='kick'?90:120,.12,'square',.1,.5);
 if(o.hp<=0){o.hp=0;o.st='ko';o.t=0;o.vy=260;o.kb=f.face*260;ts=.35;J.fb('large',SX(px),SY(py),'#ffcf5a');J.zoom=.09;bt=0;banner='K.O.';phase='ko';pt=0;tone(70,.9,'sawtooth',.1,.3)}}
function upd(f,o,inp,dt){
 f.ext=0;
 if(f.st==='ko'){f.t+=dt;f.x+=f.kb*dt;f.kb*=Math.pow(.02,dt);f.vy-=G*dt;f.y+=f.vy*dt;if(f.y<0){f.y=0;f.vy=0}return clampx(f)}
 if(f.hs>0){f.hs-=dt;f.x+=f.kb*dt;f.kb*=Math.pow(.01,dt);if(f.hs<=0){f.hs=0;if(f.st==='hit')f.st='idle'}}
 else if(f.at){const a=ATK[f.at.type];f.at.t+=dt;const T=f.at.t;
   f.ext=T<a.w?-.35*(T/a.w):T<a.w+a.a?-.35+1.35*((T-a.w)/a.a):1-(T-a.w-a.a)/a.r;
   if(T>=a.w&&T<a.w+a.a&&!f.at.hit){
     if(f.at.type==='special'){if(!f.at.sp){f.at.sp=1;cin={t:0,own:f===P?1:-1};J.hold(.22);pr.push({x:f.x+f.face*20,h:f.y+52,vx:f.face*300,own:f,life:2});J.ring(SX(f.x+f.face*20),SY(f.y+52),{col:'#ffcf5a',r1:60*s,life:.35,w:5});J.burst(SX(f.x+f.face*20),SY(f.y+52),{n:14,col:['#ffcf5a','#ff7a2a'],speed:200*s,angle:f.face>0?0:3.14,spread:1.4,life:.4,size:5*s});J.add(.2);tone(300,.4,'sawtooth',.08,2.2)}}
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
function fin(win){st='over';$('#fs').textContent=win?'Champion':'Defeated';$('#fb').textContent=win?ENDING:'Lost to '+FOES[fi].name+'. Try again.';$('#retry').textContent=win?'Fight again':'Rematch';$('#over').classList.remove('hide');window.__win=win}
function retry(){if(window.__win){start()}else{pw=ew=0;round=1;setup();st='play';$('#over').classList.add('hide')}}
const STORY=[
 {tag:'THE FIRST HEARTH',l:[['KOGA','The Ember Flame of your dojo went out the night the rains came, Ren.'],['REN','Then I will light it again. Your hearth holds the first spark.'],['KOGA','Then take it from me. Gently, if you can.']]},
 {tag:'THE SECOND HEARTH',l:[['MIYU','Koga yielded his spark. He never yields anything.'],['REN','He said you would test my heart, not my fists.'],['MIYU','Both, little ember. Show me you can stay lit.']]},
 {tag:'THE THIRD HEARTH',l:[['RAIJIN','Two sparks in your hands. The thunder wants the last one.'],['REN','I did not come this far to go dark now.'],['RAIJIN','Then burn loud enough for the whole mountain to hear!']]}];
const ENDING='Three sparks glow in Ren\'s palm. Back at the dojo the old lantern wakes, and the Ember Flame burns again.';
function story(w,h){const S=STORY[fi],k=Math.min(1,pt/.5),n=Math.min(S.l.length-1,pt/2.6|0),[who,tx]=S.l[n];x.save();x.globalAlpha=k;x.fillStyle='#0d0509cc';x.fillRect(0,0,w,h);
 x.textAlign='center';x.font='15px Bg';x.fillStyle='#ffcf5a';x.fillText(S.tag,w/2,h*.2);x.strokeStyle='#ffcf5a';x.lineWidth=2;x.beginPath();x.moveTo(w/2-60,h*.2+12);x.lineTo(w/2+60,h*.2+12);x.stroke();
 const bw=Math.min(w-32,430),bh=130,bx=(w-bw)/2,by=h*.5-bh/2,left=who==='REN';x.fillStyle='#1b0c14';x.beginPath();x.roundRect(bx,by,bw,bh,12);x.fill();x.strokeStyle=left?'#ff9a4d':'#b46bff';x.lineWidth=3;x.stroke();
 x.fillStyle=left?'#ff9a4d':'#b46bff';x.beginPath();x.roundRect(bx+14,by-16,Math.max(70,who.length*14+24),30,8);x.fill();x.fillStyle='#14060c';x.font='18px Bungee,sans-serif';x.textAlign='left';x.fillText(who,bx+26,by+6);
 x.fillStyle='#fff1dc';x.font='17px Bg';const ws=tx.split(' ');let ln='',yy=by+52;for(const wd of ws){if(x.measureText(ln+wd).width>bw-40){x.fillText(ln,bx+20,yy);ln='';yy+=24}ln+=wd+' '}x.fillText(ln,bx+20,yy);
 x.textAlign='center';x.globalAlpha=k*(.5+.4*Math.sin(time*5));x.font='13px Bg';x.fillStyle='#ffffffb0';x.fillText('Tap to fight',w/2,by+bh+34);x.restore()}
function skipStory(){if(phase==='story'&&pt>.5){phase='intro';pt=0;banner='ROUND '+round;bt=0}}
addEventListener('pointerdown',skipStory);addEventListener('keydown',skipStory);
let cin=null,imp=null;
function impact(w,h,dt){if(!imp)return;imp.t+=dt;const k=imp.t/.11;if(k>=1){imp=null;return}x.save();x.globalAlpha=.94;x.fillStyle='#eef3ff';x.fillRect(0,0,w,h);x.fillStyle='#0b0f1c';const R0=Math.max(w,h);x.beginPath();for(let i=0;i<28;i++){const a=i/28*6.283,r=(i%2?.1:.34+((i*7)%5)*.05)*R0*(.6+k*.6);x[i?'lineTo':'moveTo'](imp.x+Math.cos(a)*r,imp.y+Math.sin(a)*r)}x.closePath();x.fill();x.strokeStyle='#0b0f1c';for(let i=0;i<90;i++){if((i*13)%7<3)continue;const a=i/90*6.283+.3,r1=R0*(.25+((i*29)%10)/40),r2=r1+R0*(.3+((i*11)%6)/12);x.lineWidth=1+((i*5)%4);x.beginPath();x.moveTo(imp.x+Math.cos(a)*r1,imp.y+Math.sin(a)*r1);x.lineTo(imp.x+Math.cos(a)*r2,imp.y+Math.sin(a)*r2);x.stroke()}x.restore()}
function cutin(w,h,dt){if(!cin)return;cin.t+=dt;const k=cin.t/.7;if(k>=1){cin=null;return}const a=k<.15?k/.15:k>.7?(1-k)/.3:1,d=cin.own;
 x.save();x.globalAlpha=a*.55;x.fillStyle='#14040c';x.fillRect(0,0,w,h);x.globalAlpha=a;
 // speed lines
 x.strokeStyle='rgba(255,236,190,.55)';x.lineWidth=2;const cx=w/2,cy=h*.46;for(let i=0;i<46;i++){const an=i/46*6.283+cin.t*.4,r1=Math.max(w,h)*(.22+((i*37)%10)/60),r2=r1+Math.max(w,h)*(.35+((i*17)%7)/20);x.beginPath();x.moveTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1);x.lineTo(cx+Math.cos(an)*r2,cy+Math.sin(an)*r2);x.stroke()}
 // slanted banner sliding in
 const bh=Math.min(90,h*.12),by=h*.46-bh/2,sl=(1-Math.min(1,k/.18))*w*d*-1;x.translate(sl,0);x.fillStyle='#ff5a2a';x.beginPath();x.moveTo(-40,by+16);x.lineTo(w+40,by-10);x.lineTo(w+40,by+bh-10);x.lineTo(-40,by+bh+16);x.fill();x.fillStyle='#ffcf5a';x.beginPath();x.moveTo(-40,by+bh*.78+16);x.lineTo(w+40,by+bh*.78-10);x.lineTo(w+40,by+bh-10);x.lineTo(-40,by+bh+16);x.fill();
 x.rotate(-.04);x.font=Math.min(54,w*.12)+'px Bungee,sans-serif';x.textAlign='center';x.lineWidth=7;x.strokeStyle='#2a0a10';x.strokeText('EMBER BURST',w/2,by+bh*.62+8);x.fillStyle='#fff6df';x.fillText('EMBER BURST',w/2,by+bh*.62+8);x.restore()}
function hud(w){const bw=Math.min(w*.4,230),y=16,sk=-.28;
 const slant=(px,py,wd,ht,dir)=>{x.beginPath();x.moveTo(px+ht*-sk*dir*0,py);x.lineTo(px+wd*dir,py);x.lineTo(px+wd*dir+ht*sk*dir*-1,py+ht);x.lineTo(px+ht*sk*dir*-1,py+ht);x.closePath()};
 const bar=(px,dirn,f,name,wins)=>{f.dh=f.dh===undefined?f.hp:f.dh;f.dh+=(f.hp-f.dh)*.06;if(f.dh<f.hp)f.dh=f.hp;
  const hp=Math.max(0,f.hp)/100,dh=Math.max(0,f.dh)/100,low=hp<.3,pulse=low?.5+.5*Math.sin(time*9):0;
  x.save();x.translate(px,y);x.scale(dirn,1);x.transform(1,0,sk,1,0,0);
  x.fillStyle='#120610d9';x.beginPath();x.roundRect(-4,-4,bw+8,30,5);x.fill();
  x.fillStyle='#ffffff14';x.fillRect(0,0,bw,22);
  x.fillStyle='#ffe9c0';x.fillRect(0,0,bw*dh,22);
  const gr=x.createLinearGradient(0,0,0,22);if(low){gr.addColorStop(0,'#ff8a6a');gr.addColorStop(1,'#d8261a')}else{gr.addColorStop(0,'#ffe27a');gr.addColorStop(.5,'#ff9a2a');gr.addColorStop(1,'#d9501a')}
  x.fillStyle=gr;x.fillRect(0,0,bw*hp,22);x.fillStyle='rgba(255,255,255,.28)';x.fillRect(0,0,bw*hp,6);
  if(low){x.fillStyle='rgba(255,60,40,'+pulse*.3+')';x.fillRect(0,0,bw,22)}
  x.strokeStyle='#00000055';x.lineWidth=1.5;for(let i=1;i<10;i++){x.beginPath();x.moveTo(bw*i/10,0);x.lineTo(bw*i/10,22);x.stroke()}
  x.strokeStyle='#ffcf5a';x.lineWidth=2.5;x.beginPath();x.roundRect(-4,-4,bw+8,30,5);x.stroke();
  // super meter: two segments, glows when a fireball is ready
  for(let i=0;i<2;i++){const sx=i*(bw*.34+4),wd=bw*.34,fill=clamp01((f.meter-i*50)/50),rdy=f.meter>=50;x.fillStyle='#120610d9';x.fillRect(sx,29,wd,8);x.fillStyle=rdy?'#9df0ff':'#3f9fc4';x.fillRect(sx+1,30,(wd-2)*fill,6);if(rdy&&i===0){x.fillStyle='rgba(157,240,255,'+(.25+.25*Math.sin(time*8))+')';x.fillRect(sx,27,wd,12)}x.strokeStyle='#ffffff55';x.lineWidth=1.2;x.strokeRect(sx,29,wd,8)}
  x.restore();
  x.font='15px Bg';x.fillStyle='#fff1dc';x.shadowColor='#000';x.shadowBlur=4;x.textAlign=dirn>0?'left':'right';x.fillText(name,px+dirn*8,y+58);x.shadowBlur=0;
  for(let i=0;i<2;i++){const cx2=px+dirn*(bw*.8-i*18),cy2=y+51;x.save();x.translate(cx2,cy2);x.rotate(.785);x.fillStyle=i<wins?'#ffcf5a':'#ffffff26';x.strokeStyle='#120610';x.lineWidth=1.5;x.fillRect(-5,-5,10,10);x.strokeRect(-5,-5,10,10);x.restore()}};
 const clamp01=v=>Math.max(0,Math.min(1,v));
 bar(24,1,P,'REN',pw);bar(w-24,-1,E,FOES[fi].name,ew);
 const tc=w/2,ty2=y+22,tr=26,tf=clamp01(timer/60);
 x.save();x.translate(tc,ty2);x.fillStyle='#120610e6';x.beginPath();for(let i=0;i<8;i++){const a=i/8*6.283+.39;x[i?'lineTo':'moveTo'](Math.cos(a)*(tr+7),Math.sin(a)*(tr+7))}x.closePath();x.fill();x.strokeStyle='#ffcf5a';x.lineWidth=2.5;x.stroke();
 x.strokeStyle=tf<.25?'#ff5a3c':'#ffd27a';x.lineWidth=4;x.lineCap='round';x.beginPath();x.arc(0,0,tr-2,-1.57,-1.57+6.283*tf);x.stroke();
 x.textAlign='center';x.font='24px Bg';x.fillStyle=tf<.25?'#ff8a6a':'#fff1dc';x.fillText(Math.ceil(timer),0,9);x.restore();
 x.textAlign='center';x.font='12px Bg';x.fillStyle='#ffffffb0';x.fillText('FIGHT '+(fi+1)+' OF 3',tc,y+68)}
loop(rdt=>{const w=innerWidth,h=innerHeight;if(x.canvas.width!==Math.floor(w*Math.min(devicePixelRatio||1,2)))layout();layout();time+=rdt;
 if(!P)setup();
 let dt=J.step(rdt)*ts;
 if(st==='play'){
  pt+=dt;if(phase==='intro'){bt+=dt;banner=pt<1.1?'ROUND '+round:'FIGHT!';if(pt>1.9){phase='fight';bt=0;banner=''}}if(phase==='story'&&pt>8.5)skipStory();
  if(phase==='fight'||phase==='ko'||phase==='end'){const live=phase==='fight';
   upd(P,E,live?pInput():{dir:0},dt);upd(E,P,live?aiInput(dt):{dir:0},dt);sep(P,E);
   if(live){timer-=dt;if(timer<=0){timer=0;endRound(P.hp>E.hp?'p':E.hp>P.hp?'e':'d')}}
   if(phase==='ko'){if(pt>1.6){ts=1;endRound(P.hp<=0?'e':'p')}}
   if(phase==='end'&&pt>2.4)nextRound()}
  pr=pr.filter(p=>{p.x+=p.vx*dt;if(dt>0)J.burst(SX(p.x),SY(p.h),{n:2,col:['#ffcf5a','#ff7a2a'],speed:30*s,life:.35,size:7*s,drag:.9});p.life-=dt;const o=p.own===P?E:P;if(o.st!=='ko'&&Math.abs(p.x-o.x)<16&&Math.abs(p.h-(o.y+50))<40){hurt(o,p.own,14,'special',p.x,p.h);return false}return p.life>0&&p.x>-20&&p.x<L+20});
  if(combo.t>0){combo.t-=dt;if(combo.t<=0)combo.n=0}
  }
 x.setTransform(1,0,0,1,0,0);const d=Math.min(devicePixelRatio||1,2);x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
 const off=J.off();if(P)view.frame(rdt,dt,P,E,pr,L,off,J.zoom,time);
 J.draw(x);
 if(P){if(P.hp<30&&P.hp>0&&st==='play'){lowT+=rdt;const vg=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(255,0,0,0)');vg.addColorStop(1,'rgba(255,30,20,'+(.22+.14*Math.sin(lowT*6))+')');x.fillStyle=vg;x.fillRect(0,0,w,h)}
  x.save();if(st!=='title')hud(w);cutin(w,h,rdt);impact(w,h,rdt);if(phase==='story'&&st==='play')story(w,h);
  cp=Math.min(1,cp+rdt*5);if(combo.n>1&&combo.t>0){const cs=1+.5*(1-ease.out(cp));x.save();x.translate(w/2,gy-170*s);x.rotate(-.05);x.scale(cs,cs);x.font='26px Bg';x.textAlign='center';x.fillStyle='#ffcf5a';x.shadowColor='#000';x.shadowBlur=6;x.fillText(combo.n+' HIT',0,0);x.restore()}
  if(banner!==lastB){lastB=banner;if(banner){J.add(banner==='FIGHT!'||banner==='K.O.'?.6:.25);if(banner==='FIGHT!')J.ring(w/2,gy*.45,{col:'#ffd9a0',r1:w*.6,life:.5,w:8})}}
  if(banner&&st==='play'){const k=Math.min(1,bt*5),sz=(banner.length>7?44:64)*(1+(1-ease.out(k))*.9);x.globalAlpha=k;x.font=sz+'px Bg';x.textAlign='center';x.lineWidth=7;x.strokeStyle='#a62a14';x.strokeText(banner,w/2,gy*.45);x.fillStyle='#ffd9a0';x.fillText(banner,w/2,gy*.45);x.globalAlpha=1}}
 x.restore()});
const K={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyW:'up',ArrowUp:'up',KeyJ:'punch',KeyK:'kick',KeyL:'block',ShiftLeft:'block',KeyU:'special',Space:'special'};
addEventListener('keydown',e=>{const k=K[e.code];if(k){keys[k]=1;e.preventDefault()}});addEventListener('keyup',e=>{const k=K[e.code];if(k&&!(k==='punch'||k==='kick'||k==='special'))keys[k]=0;else if(k)keys[k]=0});
document.querySelectorAll('.pb').forEach(b=>{const k=b.dataset.k,on=e=>{e.preventDefault();keys[k]=1;b.classList.add('on')},off=e=>{keys[k]=0;b.classList.remove('on')};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,off))});
$('#go').onclick=start;$('#retry').onclick=retry;
document.fonts.load('20px Bg');
window.__g={get st(){return st},get ph(){return phase},get pw(){return pw},get ew(){return ew},get fi(){return fi},get P(){return P},get E(){return E},key:(k,v)=>keys[k]=v,start,get combo(){return combo.n}};
