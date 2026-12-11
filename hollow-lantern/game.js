// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,noise,loop} from '../shared/kit.js';
import {T,MW,MH,CS,SOLID,build,tile,tree} from './world.js';
import {Juice,ease,bloom} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();let trees=[],waters=[],amb=0;
const touch=matchMedia('(pointer:coarse)').matches||innerWidth<700||/touch=1/.test(location.search);if(touch)document.body.classList.add('touch');
const hsh=(i,j)=>(Math.sin(i*12.9898+j*78.233)*43758.5453)%1,SH=[{c:'#62e88a',n:'Forest'},{c:'#ffc04d',n:'Ruins'},{c:'#6fd6ff',n:'Lake'}];
let m,bg,bgx,pl,en=[],pk=[],pr=[],fx=[],st='title',cam={x:0,y:0},z=1,shards=[0,0,0],keyN=0,dlg=null,msg='',msgT=0,shake=0,stop=0,time=0,joy=null,keys={},flash=0,boss=null,win=0,chestOpen=0,npc={x:24.5*T,y:35*T};
const chest={x:33.5*T,y:28.5*T},dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),R=Math.random,meet={met:0,told:0};
function say(t){msg=t;msgT=3.2}
function talk(lines,after){dlg={lines,i:0,after}}
function redraw(tx,ty,id){m[ty][tx]=id;bgx.save();bgx.scale(CS,CS);tile(bgx,id,tx,ty,m);bgx.restore()}
function init(){m=build();bg=document.createElement('canvas');bg.width=MW*T*CS;bg.height=MH*T*CS;bgx=bg.getContext('2d');bgx.save();bgx.scale(CS,CS);
 for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)tile(bgx,m[j][i],i,j,m);bgx.restore();trees=[];waters=[];for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){if(m[j][i]===1)trees.push({i,j,p:hsh(i,j)});if(m[j][i]===2)waters.push({x:i*T,y:j*T,p:hsh(i,j)})}
 pl={x:24.5*T,y:38*T,r:9,hp:10,max:10,fx:0,fy:-1,atk:0,hit:0,dash:0,dcd:0,inv:0,kx:0,ky:0,wk:0};shards=[0,0,0];keyN=0;pr=[];fx=[];win=0;chestOpen=0;flash=0;dlg=null;msgT=0;meet.met=0;meet.told=0;
 pk=[{t:'shard',i:0,x:8.5*T,y:24.5*T},{t:'shard',i:1,x:41.5*T,y:21.5*T},{t:'shard',i:2,x:24.5*T,y:10.5*T}];
 en=[];const S=(a,b)=>en.push({t:'slime',x:(a+.5)*T,y:(b+.5)*T,hp:2,r:10,tm:R()*2,mv:0,vx:0,vy:0,hf:0,sq:0});
 [[7,22],[10,23],[8,26],[11,26],[6,25],[14,31],[22,22],[27,28]].forEach(p=>S(...p));
 [[36,24],[41,27],[34,21],[42,25]].forEach(([a,b])=>en.push({t:'skel',x:(a+.5)*T,y:(b+.5)*T,hp:3,r:10,tm:1+R()*2,hf:0,vx:0,vy:0}));
 [[22,12],[28,11],[24,14],[20,9],[27,8],[15,13],[32,12]].forEach(([a,b])=>en.push({t:'bat',x:(a+.5)*T,y:(b+.5)*T,hp:1,r:8,a:R()*6,hf:0,vx:0,vy:0}));
 boss={t:'boss',x:24.5*T,y:2.8*T,hp:24,r:26,on:0,s:'idle',tm:1,hf:0,tx:0,ty:0,ring:-1,vx:0,vy:0};en.push(boss)}
const solid=(px,py)=>{const i=px/T|0,j=py/T|0;return px<0||py<0||i>=MW||j>=MH||SOLID.has(m[j][i])};
const blocked=(px,py,r)=>solid(px-r,py-r)||solid(px+r,py-r)||solid(px-r,py+r)||solid(px+r,py+r);
function spark(px,py,col,n=1,sp=90){J.burst(px,py,{n,col,speed:sp,life:.55,size:3.2,g:50})}
function bump(px,py){const i=px/T|0,j=py/T|0;if(px<0||py<0||i>=MW||j>=MH)return;const id=m[j][i];
 if(id===6){if(keyN>0){keyN--;redraw(i,j,5);tone(300,.3,'triangle',.1,2);spark(i*T+16,j*T+16,'#ffcf4a',10);say('The door unlocks.')}else if(msgT<1.5)say('Locked. A key lies somewhere in the ruins.')}
 if(id===7){if(shards.every(v=>v)){redraw(i,j,5);tone(120,.8,'sawtooth',.1,2.5);J.add(8/12);spark(i*T+16,j*T+16,'#b9a0ff',20);say('The temple gate opens.')}else if(msgT<1.5)say('The gate sleeps. '+shards.filter(v=>v).length+' of 3 shards found.')}}
function mv(e,dx,dy,r){let hit=0;if(!blocked(e.x+dx,e.y,r))e.x+=dx;else{hit=1;bump(e.x+dx+Math.sign(dx)*(r+1),e.y)}if(!blocked(e.x,e.y+dy,r))e.y+=dy;else{hit=1;bump(e.x,e.y+dy+Math.sign(dy)*(r+1))}return hit}
function hurtP(d,sx,sy){if(pl.inv>0||st!=='play')return;pl.hp-=d;pl.inv=1.1;const a=Math.atan2(pl.y-sy,pl.x-sx);pl.kx=Math.cos(a)*220;pl.ky=Math.sin(a)*220;J.add(7/12);J.hold(.07);flash=.35;tone(110,.25,'sawtooth',.1,.5);noise(.12,.2,900);spark(pl.x,pl.y,'#ff6b6b',8);
 if(pl.hp<=0){pl.hp=0;st='dead';setTimeout(()=>{$('#fs').textContent='Fallen';$('#fb').textContent=shards.filter(v=>v).length+' of 3 shards found. The vale waits.';$('#retry').textContent='Try again';$('#over').classList.remove('hide');st='over'},1000)}}
function hurtE(e,d){e.hp-=d;e.hf=.15;const a=Math.atan2(e.y-pl.y,e.x-pl.x);if(e.t!=='boss'){e.vx=Math.cos(a)*190;e.vy=Math.sin(a)*190;e.mv=.18}J.hold(.045);spark(e.x,e.y,'#fff',6,140);noise(.08,.18,2400);tone(200,.08,'square',.06);J.add(.25);
 if(e.hp<=0){e.dead=1;spark(e.x,e.y,e.t==='bat'?'#b46bff':e.t==='slime'?'#7be86f':'#e8e2d0',16,150);tone(160,.2,'triangle',.08,.5);if(e.t==='boss')bossDown();else if(R()<.3)pk.push({t:'heart',x:e.x,y:e.y})}}
function bossDown(){J.add(14/12);win=1;for(let k=0;k<60;k++)spark(boss.x,boss.y,['#ffcf4a','#fff','#b9a0ff'][k%3],1,260);tone(60,1.4,'sawtooth',.12,.3);setTimeout(()=>{st='over';$('#fs').textContent='The vale is lit';$('#fb').textContent='The Hollow Warden is gone and every lantern glows again.';$('#retry').textContent='Play again';$('#over').classList.remove('hide')},2200)}
function swing(){if(pl.atk>0||st!=='play')return;pl.atk=.26;pl.hit=0;const fa=Math.atan2(pl.fy,pl.fx);J.burst(pl.x+pl.fx*24,pl.y+pl.fy*24,{n:7,col:['#fff6c8','#ffd27a'],speed:130,angle:fa,spread:1.8,life:.28,size:3,drag:.9});noise(.1,.1,3500);tone(260,.1,'triangle',.05,1.6)}
function dash(){if(pl.dcd>0||st!=='play')return;pl.dash=.17;pl.dcd=.55;pl.inv=Math.max(pl.inv,.2);tone(150,.12,'sine',.07,2)}
function talkElder(){const n=shards.filter(v=>v).length;talk(n===0&&!meet.told?['Elder: Hollow Vale was bright once. Then the lanterns died.','Three shards hold their light: one in the Forest to the west, one in the Ruins to the east, one on the Lake island to the north.','Gather them and open the temple gate. Swing your blade at bushes and foes. Dash to slip past danger.']:n<3?['Elder: '+(3-n)+' shard'+(3-n>1?'s':'')+' left. The Forest west, the Ruins east, the Lake north.']:['Elder: You have all three. The temple waits at the top of the lake bridge. Be careful, child.']);meet.told=1}
function bossAI(e,dt,dx,dy,d){if(!e.on){if(pl.y<5.4*T&&pl.y>T){e.on=1;talk(['A rumble shakes the temple.','Hollow Warden: Who dares wake the dark?'])}return}
 const rage=e.hp<12;e.tm-=dt;
 if(e.s==='idle'){const sp=rage?46:32;mv(e,dx/d*sp*dt,dy/d*sp*dt,18);if(e.tm<=0){const r=R();e.s=r<.45?'charge':r<.8||!rage?'slam':'summon';e.tm=e.s==='charge'?.7:e.s==='slam'?.9:.8;e.tx=pl.x;e.ty=pl.y}}
 else if(e.s==='charge'){if(e.tm<=0){e.s='dash';e.tm=.8;const a=Math.atan2(e.ty-e.y,e.tx-e.x);e.vx=Math.cos(a)*(rage?250:210);e.vy=Math.sin(a)*(rage?250:210);tone(90,.5,'sawtooth',.1,.6)}}
 else if(e.s==='dash'){if(mv(e,e.vx*dt,e.vy*dt,18)){J.add(9/12);e.tm=0;tone(70,.3,'square',.1,.5)}if(e.tm<=0){e.s='idle';e.tm=rage?.6:1}}
 else if(e.s==='slam'){if(e.tm<=0){e.s='wave';e.ring=0;e.tm=.6;J.fb('large',e.x,e.y+20,'#ff9a7a');J.burst(e.x,e.y+20,{n:16,col:'#8a8aa8',speed:230,life:.9,size:5,rect:1,g:420,angle:-1.57,spread:2.6,glow:false});J.burst(e.x,e.y+24,{n:12,col:'#b9b3c8',speed:120,life:.9,size:7,glow:false,g:-10});tone(60,.5,'sawtooth',.12,.4);noise(.3,.3,500)}}
 else if(e.s==='wave'){e.ring+=dt*260;const d2=dist(e,pl);if(Math.abs(d2-e.ring)<12&&e.ring<150)hurtP(2,e.x,e.y);if(e.tm<=0){e.s='idle';e.ring=-1;e.tm=rage?.7:1.2}}
 else if(e.s==='summon'){if(e.tm<=0){for(let q=0;q<2;q++)en.push({t:'slime',x:e.x+(q?36:-36),y:e.y+30,hp:2,r:10,tm:.3,mv:0,vx:0,vy:0,hf:0,sq:0});tone(200,.4,'triangle',.08,.5);e.s='idle';e.tm=1}}}
function upd(dt){time+=dt;amb-=dt;if(amb<=0){amb=.09;const ax0=cam.x+(R()-.5)*(innerWidth/z),ay0=cam.y+(R()-.5)*(innerHeight/z);if(R()<.5)J.burst(ax0,ay0,{n:1,col:'#e6ff8a',speed:10,life:3.2,size:3.2,drag:.99,g:-2});else J.burst(ax0,cam.y-innerHeight/z/2-10,{n:1,col:['#6fbd52','#c9a64a'][R()*2|0],speed:14,life:6,size:2.6,rect:1,g:18,drag:.995,angle:.5,spread:.8,glow:false})}

 const k=keys;let ax=(k.right?1:0)-(k.left?1:0),ay=(k.down?1:0)-(k.up?1:0);if(joy){ax=joy.dx;ay=joy.dy}const l=Math.hypot(ax,ay);if(l>1){ax/=l;ay/=l}
 if(k.atk){k.atk=0;if(!dlg)swing()}if(k.dash){k.dash=0;if(!dlg)dash()}
 if(dlg||st!=='play')return;
 pl.inv-=dt;pl.dcd-=dt;if(pl.atk>0)pl.atk-=dt;
 if(l>.15){pl.fx=ax/Math.max(l,1);pl.fy=ay/Math.max(l,1);pl.wk+=dt*10;if(R()<dt*7)J.burst(pl.x,pl.y+8,{n:1,col:'#cbbf9f',speed:16,life:.45,size:3,glow:false,g:-8})}
 let sp=pl.atk>0?60:110,vx=ax*sp,vy=ay*sp;if(pl.dash>0){pl.dash-=dt;vx=pl.fx*320;vy=pl.fy*320;J.burst(pl.x,pl.y,{n:2,col:'#d9f0ff',speed:20,life:.3,size:5})}
 pl.kx*=Math.pow(.003,dt);pl.ky*=Math.pow(.003,dt);mv(pl,(vx+pl.kx)*dt,(vy+pl.ky)*dt,pl.r);
 if(pl.atk>0&&!pl.hit&&pl.atk<.2){pl.hit=1;const fa=Math.atan2(pl.fy,pl.fx);
  for(const e of en){if(e.dead||(e.t==='boss'&&!e.on))continue;const dx=e.x-pl.x,dy=e.y-pl.y,d=Math.hypot(dx,dy);if(d<44+e.r){let da=Math.abs(Math.atan2(dy,dx)-fa);if(da>Math.PI)da=2*Math.PI-da;if(da<1.25||d<e.r+14)hurtE(e,1)}}
  const bx=pl.x+pl.fx*26,by=pl.y+pl.fy*26,bi=bx/T|0,bj=by/T|0;if(m[bj]&&m[bj][bi]===8){redraw(bi,bj,0);spark(bi*T+16,bj*T+16,'#43b45c',10,120);tone(400,.1,'triangle',.06);if(R()<.4)pk.push({t:'heart',x:bi*T+16,y:bj*T+16})}
  if(dist(pl,npc)<40)talkElder()}
 if(Math.abs(pl.x-chest.x)<20&&Math.abs(pl.y-chest.y)<20&&!chestOpen){chestOpen=1;keyN++;tone(520,.4,'triangle',.1,2);spark(chest.x,chest.y,'#ffcf4a',14,110);say('You found a small key.')}
 pk=pk.filter(p=>{if(dist(p,pl)<(p.t==='shard'?34:16)){if(p.t==='heart'){if(pl.hp>=pl.max)return true;pl.hp=Math.min(pl.max,pl.hp+2);tone(660,.2,'sine',.08);say('Health restored.')}
   else if(p.t==='shard'){shards[p.i]=1;tone(440,1,'triangle',.1,2);tone(660,1.1,'sine',.07,2);J.fb('large',p.x,p.y,SH[p.i].c);J.ring(p.x,p.y,{col:SH[p.i].c,r1:150,life:1,w:8});spark(p.x,p.y,SH[p.i].c,30,200);const n=shards.filter(v=>v).length;say(SH[p.i].n+' shard found. '+n+' of 3.');if(n===3)setTimeout(()=>say('All three shards. Go to the temple in the north.'),3300)}return false}return true});
 for(const e of en){if(e.dead)continue;e.hf-=dt;const dx=pl.x-e.x,dy=pl.y-e.y,d=Math.hypot(dx,dy)||1;
  if(e.t==='slime'){e.sq*=.9;if(e.mv>0){e.mv-=dt;mv(e,e.vx*dt,e.vy*dt,e.r);e.vx*=.96;e.vy*=.96}else{e.tm-=dt;if(e.tm<=0){e.tm=.9+R()*1.1;const h=d<190,a=h?Math.atan2(dy,dx):R()*6.28;e.vx=Math.cos(a)*(h?125:60);e.vy=Math.sin(a)*(h?125:60);e.mv=.42;e.sq=.3}}}
  if(e.t==='bat'){e.a+=dt*5;const h=d<230,sx=h?dx/d*72:Math.cos(e.a*.3)*28,sy=h?dy/d*72:Math.sin(e.a*.4)*28;e.x+=(sx+Math.cos(e.a*2)*50+e.vx)*dt;e.y+=(sy+Math.sin(e.a*2.3)*50+e.vy)*dt;e.vx*=.9;e.vy*=.9;e.x=Math.max(40,Math.min(MW*T-40,e.x));e.y=Math.max(40,Math.min(MH*T-40,e.y))}
  if(e.t==='skel'){e.tm-=dt;const v=d<95?-1:d>150?1:0;if(d<260&&v)mv(e,dx/d*v*48*dt,dy/d*v*48*dt,e.r);if(e.hf>0)mv(e,e.vx*dt,e.vy*dt,e.r);e.vx*=.9;e.vy*=.9;if(e.tm<=0&&d<230){e.tm=2+R();pr.push({x:e.x,y:e.y,vx:dx/d*135,vy:dy/d*135,l:3});tone(500,.1,'square',.04,.6)}}
  if(e.t==='boss')bossAI(e,dt,dx,dy,d);
  if(d<e.r+pl.r-2&&e.t!=='skel'&&!(e.t==='boss'&&!e.on))hurtP(e.t==='boss'?2:1,e.x,e.y)}
 en=en.filter(e=>!e.dead);
 pr=pr.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(dist(p,pl)<12){hurtP(2,p.x,p.y);return false}return p.l>0&&!solid(p.x,p.y)});
 if(flash>0)flash-=dt;if(msgT>0)msgT-=dt;
 if(dist(pl,npc)<50&&!meet.met){meet.met=1}}
function hero(){const bob=Math.sin(pl.wk)*1.5,fa=Math.atan2(pl.fy,pl.fx),inv=pl.inv>0&&((time*20|0)%2);if(inv)x.globalAlpha=.4;
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(pl.x,pl.y+8,9,4,0,0,6.3);x.fill();
 const dn=pl.fy>.4,up=pl.fy<-.4;
 x.fillStyle='#3a2a1e';x.fillRect(pl.x-6,pl.y+3+Math.max(0,Math.sin(pl.wk))*2,4,5);x.fillRect(pl.x+2,pl.y+3+Math.max(0,-Math.sin(pl.wk))*2,4,5);
 x.fillStyle='#2f9e57';x.beginPath();x.roundRect(pl.x-8,pl.y-8+bob*.3,16,14,5);x.fill();x.fillStyle='#8a5a2b';x.fillRect(pl.x-8,pl.y+1+bob*.3,16,2.5);
 x.fillStyle='#f0c29a';x.beginPath();x.arc(pl.x,pl.y-12+bob*.4,7.5,0,6.3);x.fill();
 if(!up){x.fillStyle='#2b1d12';x.beginPath();x.arc(pl.x+pl.fx*2.5-2.2,pl.y-11.5+bob*.4+(dn?1:0),1.1,0,6.3);x.arc(pl.x+pl.fx*2.5+2.2,pl.y-11.5+bob*.4+(dn?1:0),1.1,0,6.3);x.fill()}
 x.fillStyle='#2f9e57';x.beginPath();x.moveTo(pl.x-8,pl.y-13+bob*.4);x.quadraticCurveTo(pl.x,pl.y-26+bob*.4,pl.x+8,pl.y-13+bob*.4);x.lineTo(pl.x+14-pl.fx*3,pl.y-19+bob*.4-pl.fy*2);x.lineTo(pl.x+3,pl.y-18);x.fill();x.fillStyle='#e8b94a';x.fillRect(pl.x-8,pl.y-14+bob*.4,16,2.2);
 const sa=pl.atk>0?fa-1.3+(1-pl.atk/.26)*2.6:fa+.9;x.strokeStyle='#e6e9f2';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(pl.x+Math.cos(sa)*5,pl.y-2+Math.sin(sa)*5);x.lineTo(pl.x+Math.cos(sa)*22,pl.y-2+Math.sin(sa)*22);x.stroke();
 x.strokeStyle='#e8b94a';x.beginPath();x.moveTo(pl.x+Math.cos(sa+1.57)*3+Math.cos(sa)*6,pl.y-2+Math.sin(sa+1.57)*3+Math.sin(sa)*6);x.lineTo(pl.x-Math.cos(sa+1.57)*3+Math.cos(sa)*6,pl.y-2-Math.sin(sa+1.57)*3+Math.sin(sa)*6);x.stroke();
 if(pl.atk>0){const p=1-pl.atk/.26;x.shadowColor='#ffe9a0';x.shadowBlur=16;x.strokeStyle='rgba(255,246,200,'+(.9-p*.7)+')';x.lineWidth=7*(1-p*.6);x.beginPath();x.arc(pl.x,pl.y-2,30,fa-1.3,fa-1.3+Math.min(1,p*1.6)*2.6);x.stroke();x.shadowBlur=0}
 x.globalAlpha=1}
function foe(e){const fl=e.hf>0;x.save();x.translate(e.x,e.y);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,e.r*.7,e.r,e.r*.4,0,0,6.3);x.fill();
 if(e.t==='slime'){x.scale(1+e.sq,1-e.sq*.8);x.fillStyle=fl?'#fff':'#58d65c';x.beginPath();x.arc(0,0,e.r,Math.PI,0);x.quadraticCurveTo(e.r,e.r*.8,0,e.r*.8);x.quadraticCurveTo(-e.r,e.r*.8,-e.r,0);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-3.5,-4,3,2,-.5,0,6.3);x.fill();x.fillStyle='#10301a';x.beginPath();x.arc(-3.5,0,1.8,0,6.3);x.arc(3.5,0,1.8,0,6.3);x.fill()}
 if(e.t==='bat'){const w=Math.sin(time*20+e.a)*.8;x.fillStyle=fl?'#fff':'#5b3a8c';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-14,-10+w*8,-17,2);x.quadraticCurveTo(-9,0,-6,6);x.lineTo(0,3);x.lineTo(6,6);x.quadraticCurveTo(9,0,17,2);x.quadraticCurveTo(14,-10+w*8,0,0);x.fill();x.fillStyle=fl?'#fff':'#3a2260';x.beginPath();x.arc(0,0,6,0,6.3);x.fill();x.fillStyle='#ff4f6a';x.fillRect(-3.5,-1.5,2,2);x.fillRect(1.5,-1.5,2,2)}
 if(e.t==='skel'){x.fillStyle=fl?'#fff':'#e8e2d0';x.fillRect(-5,-2,10,12);x.fillStyle='#b8b09a';for(let i=0;i<3;i++)x.fillRect(-5,i*4,10,1.4);x.fillStyle=fl?'#fff':'#f3eedd';x.beginPath();x.arc(0,-8,7.5,0,6.3);x.fill();x.fillStyle='#1a1420';x.fillRect(-4.5,-10,3,3.5);x.fillRect(1.5,-10,3,3.5);x.fillRect(-2,-4,4,2);x.strokeStyle='#8a5a2b';x.lineWidth=2;x.beginPath();x.arc(8,2,8,-1.2,1.2);x.stroke()}
 if(e.t==='boss'){const tel=e.s==='charge'||e.s==='slam'||e.s==='summon',pu=tel&&((time*14|0)%2);x.fillStyle=fl||pu?'#ffd0d0':'#6c6f8a';x.beginPath();x.roundRect(-24,-14,48,44,12);x.fill();x.fillStyle=fl?'#fff':'#868aa8';x.beginPath();x.roundRect(-30,-4,16,22,6);x.roundRect(14,-4,16,22,6);x.fill();x.fillStyle=fl?'#fff':'#7d819e';x.beginPath();x.roundRect(-17,-30,34,24,9);x.fill();x.fillStyle=e.on?(e.hp<12?'#ff4f3a':'#ffcf4a'):'#444';x.beginPath();x.arc(-6,-19,3.5,0,6.3);x.arc(6,-19,3.5,0,6.3);x.fill();
  const g=x.createRadialGradient(0,8,0,0,8,18);g.addColorStop(0,'#fff6c0');g.addColorStop(1,'#ffcf4a00');x.fillStyle=g;x.beginPath();x.arc(0,8,18+Math.sin(time*5)*2,0,6.3);x.fill();x.fillStyle=e.on?'#ffcf4a':'#555';x.beginPath();x.arc(0,8,6,0,6.3);x.fill()}
 x.restore();if(e.t==='boss'&&e.ring>=0){x.strokeStyle='rgba(255,120,90,.8)';x.lineWidth=6;x.beginPath();x.arc(e.x,e.y,e.ring,0,6.3);x.stroke();x.strokeStyle='rgba(255,220,180,.5)';x.lineWidth=2;x.beginPath();x.arc(e.x,e.y,Math.max(0,e.ring-5),0,6.3);x.stroke()}
 if(e.t==='boss'&&e.s==='charge'){x.strokeStyle='rgba(255,90,70,.5)';x.lineWidth=18;x.setLineDash([8,8]);x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.tx,e.ty);x.stroke();x.setLineDash([])}}
function elder(){x.save();x.translate(npc.x,npc.y);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,9,10,4,0,0,6.3);x.fill();x.fillStyle='#6a4bb0';x.beginPath();x.moveTo(-9,10);x.lineTo(-6,-8);x.lineTo(6,-8);x.lineTo(9,10);x.fill();x.fillStyle='#f0c29a';x.beginPath();x.arc(0,-13,7,0,6.3);x.fill();x.fillStyle='#f3f3f3';x.beginPath();x.moveTo(-7,-12);x.quadraticCurveTo(0,6,7,-12);x.quadraticCurveTo(0,-8,-7,-12);x.fill();x.beginPath();x.arc(0,-18,7.5,Math.PI,0);x.fill();x.strokeStyle='#8a5a2b';x.lineWidth=2.5;x.beginPath();x.moveTo(11,12);x.lineTo(11,-12);x.stroke();x.fillStyle='#ffcf4a';x.beginPath();x.arc(11,-14,3.5,0,6.3);x.fill();x.restore();
 if(dist(pl,npc)<60&&!dlg){x.fillStyle='#fff';x.font='700 12px Cz';x.textAlign='center';x.fillText('Swing to talk',npc.x,npc.y-30)}}
function item(p){const b=Math.sin(time*4+p.x)*2;x.save();x.translate(p.x,p.y+b);if(p.t==='heart'){x.fillStyle='#ff4f6a';x.beginPath();x.moveTo(0,5);x.bezierCurveTo(-10,-2,-6,-9,0,-4);x.bezierCurveTo(6,-9,10,-2,0,5);x.fill();x.fillStyle='#fff5';x.beginPath();x.arc(-3,-3,1.6,0,6.3);x.fill()}
 if(p.t==='shard'){const col=SH[p.i].c,g=x.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,col+'aa');g.addColorStop(1,col+'00');x.fillStyle=g;x.beginPath();x.arc(0,0,30,0,6.3);x.fill();x.save();x.globalCompositeOperation='lighter';const bm=x.createLinearGradient(0,-130,0,10);bm.addColorStop(0,col+'00');bm.addColorStop(1,col+'66');x.fillStyle=bm;x.fillRect(-7-Math.sin(time*3)*1.5,-130,14+Math.sin(time*3)*3,140);x.restore();x.fillStyle=col;x.beginPath();x.moveTo(0,-11);x.lineTo(7,0);x.lineTo(0,11);x.lineTo(-7,0);x.fill();x.fillStyle='#fff8';x.beginPath();x.moveTo(0,-11);x.lineTo(-7,0);x.lineTo(0,0);x.fill()}x.restore()}
function chestDraw(){x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(chest.x,chest.y+10,13,4,0,0,6.3);x.fill();x.fillStyle='#8a5a2b';x.fillRect(chest.x-12,chest.y-5,24,15);x.fillStyle='#a8703a';if(chestOpen)x.fillRect(chest.x-12,chest.y-14,24,6);else{x.beginPath();x.roundRect(chest.x-12,chest.y-9,24,8,3);x.fill()}x.fillStyle='#e8b94a';x.fillRect(chest.x-12,chest.y+1,24,2.5);x.fillRect(chest.x-2,chest.y-2,4,6)}
function heartPath(px,py,s){x.save();x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(0,6);x.bezierCurveTo(-12,-2,-7,-11,0,-5);x.bezierCurveTo(7,-11,12,-2,0,6);x.restore()}
function hud(w,h){const n=pl.max/2;for(let i=0;i<n;i++){const v=pl.hp-i*2,px=w/2-n*13+i*26+13,py=26;heartPath(px,py,1.1);x.fillStyle='#00000066';x.fill();if(v>0){x.save();x.beginPath();x.rect(px-14,py-14,v>=2?28:14,28);x.clip();heartPath(px,py,1.1);x.fillStyle='#ff4f6a';x.fill();x.restore()}x.strokeStyle='#ffffffaa';x.lineWidth=1.5;heartPath(px,py,1.1);x.stroke()}
 for(let i=0;i<3;i++){const px=w/2-24+i*24,py=58;x.fillStyle=shards[i]?SH[i].c:'#ffffff30';x.beginPath();x.moveTo(px,py-9);x.lineTo(px+6,py);x.lineTo(px,py+9);x.lineTo(px-6,py);x.fill();if(shards[i]){x.shadowColor=SH[i].c;x.shadowBlur=10;x.fill();x.shadowBlur=0}}
 if(keyN){x.fillStyle='#ffcf4a';x.beginPath();x.arc(w/2+54,58,5,0,6.3);x.fill();x.fillRect(w/2+58,56.5,12,3);x.fillRect(w/2+66,56.5,2.5,7)}
 if(boss&&boss.on&&!boss.dead){const bw=Math.min(w*.7,320),by=h-(touch?250:40);x.fillStyle='#000a';x.fillRect(w/2-bw/2,by,bw,12);x.fillStyle='#b9a0ff';x.fillRect(w/2-bw/2+2,by+2,Math.max(0,(bw-4)*boss.hp/24),8);x.fillStyle='#fff';x.font='700 12px Cz';x.textAlign='center';x.fillText('HOLLOW WARDEN',w/2,by-6)}
 if(msgT>0){x.globalAlpha=Math.min(1,msgT);x.font='700 16px Cz';x.textAlign='center';const tw=x.measureText(msg).width+30;x.fillStyle='#000a';x.beginPath();x.roundRect(w/2-tw/2,82,tw,32,8);x.fill();x.fillStyle='#f6edd0';x.fillText(msg,w/2,103);x.globalAlpha=1}}
function wrap(t,mw){const ws=t.split(' '),o=[];let l='';for(const q of ws){if(x.measureText(l+q).width>mw){o.push(l);l=q+' '}else l+=q+' '}o.push(l);return o}
function dialog(w,h){const bw=Math.min(w-24,520),bh=140,bx=(w-bw)/2,by=h-bh-(touch?210:24);x.fillStyle='#0b1324f0';x.beginPath();x.roundRect(bx,by,bw,bh,10);x.fill();x.strokeStyle='#e8b94a';x.lineWidth=3;x.stroke();x.font='700 17px Cz';x.textAlign='left';x.fillStyle='#f6edd0';wrap(dlg.lines[dlg.i],bw-36).forEach((q,i)=>x.fillText(q,bx+18,by+34+i*24));x.fillStyle='#e8b94a';x.font='700 12px Cz';x.textAlign='right';x.fillText(dlg.i<dlg.lines.length-1?'Tap to continue':'Tap to close',bx+bw-16,by+bh-12)}
function render(w,h){const d=Math.min(devicePixelRatio||1,2);z=Math.min(w/(11*T),h/(touch?15:12)/T);
 const hw=w/2/z,hh=h/2/z;cam.x=Math.max(hw,Math.min(MW*T-hw,pl.x));cam.y=Math.max(hh,Math.min(MH*T-hh,pl.y+(touch?h*.07/z:0)));
 const o=J.off(),sx=o[0],sy=o[1];
 x.setTransform(d*z,0,0,d*z,(-cam.x*z+w/2+sx)*d,(-cam.y*z+h/2+sy)*d);x.fillStyle='#10192e';x.fillRect(0,0,MW*T,MH*T);x.drawImage(bg,0,0,MW*T,MH*T);
 const vx0=cam.x-hw-40,vx1=cam.x+hw+40,vy0=cam.y-hh-60,vy1=cam.y+hh+60;
 x.save();x.lineWidth=1.4;x.lineCap='round';for(const wt of waters){if(wt.x<vx0||wt.x>vx1||wt.y<vy0||wt.y>vy1)continue;const ph=time*1.6+wt.p*30,a=.12+.2*Math.max(0,Math.sin(ph));x.strokeStyle='rgba(255,255,255,'+a+')';const yy=wt.y+10+((wt.p*7)%1+1)*8,xx=wt.x+6+Math.sin(ph*.7)*5;x.beginPath();x.moveTo(xx,yy);x.quadraticCurveTo(xx+5,yy-2.5,xx+10,yy);x.stroke()}x.restore();
 const L=[{y:npc.y,f:elder},{y:chest.y,f:chestDraw},{y:pl.y,f:hero}];en.forEach(e=>L.push({y:e.y,f:()=>foe(e)}));for(const t of trees){const X=t.i*T,Y=t.j*T;if(X<vx0||X>vx1||Y<vy0||Y>vy1)continue;L.push({y:Y+29,f:()=>{const sw=Math.sin(time*1.25+t.i*.7+t.j*.4)*.022+Math.sin(time*.4+t.i*.2)*.012;x.save();x.translate(X+16,Y+29);x.rotate(sw);x.translate(-X-16,-Y-29);tree(x,t.i,t.j);x.restore()}})}pk.forEach(p=>L.push({y:p.y-4,f:()=>item(p)}));L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 pr.forEach(p=>{x.save();x.translate(p.x,p.y);x.rotate(Math.atan2(p.vy,p.vx));x.fillStyle='#e8e2d0';x.fillRect(-7,-1,14,2);x.fillStyle='#ff6b6b';x.beginPath();x.moveTo(7,-3);x.lineTo(11,0);x.lineTo(7,3);x.fill();x.restore()});
 J.draw(x);
 x.setTransform(d,0,0,d,0,0);bloom(c,x,.3);
 const lit=win?3:shards.filter(v=>v).length,A=win?0:.62-lit*.15,px=(pl.x-cam.x)*z+w/2,py=(pl.y-cam.y)*z+h/2,r0=(150+lit*50)*z,gr=x.createRadialGradient(px,py,r0*.35,px,py,r0*2.1);gr.addColorStop(0,'rgba(6,8,28,0)');gr.addColorStop(1,'rgba(6,8,28,'+A+')');x.fillStyle=gr;x.fillRect(0,0,w,h);

 x.save();x.globalCompositeOperation='lighter';const lg=x.createRadialGradient(px,py,0,px,py,110*z);lg.addColorStop(0,'rgba(255,190,110,.17)');lg.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=lg;x.fillRect(0,0,w,h);x.restore();
 const vg=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.4,w/2,h/2,Math.max(w,h)*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=vg;x.fillRect(0,0,w,h);
 if(flash>0){x.fillStyle='rgba(255,40,60,'+flash*.5+')';x.fillRect(0,0,w,h)}
 if(st!=='title'){hud(w,h);if(dlg)dialog(w,h);if(joy){x.strokeStyle='#ffffff55';x.lineWidth=3;x.beginPath();x.arc(joy.ox,joy.oy,48,0,6.3);x.stroke();x.fillStyle='#ffffff55';x.beginPath();x.arc(joy.ox+joy.dx*40,joy.oy+joy.dy*40,22,0,6.3);x.fill()}}}
init();
loop(rdt=>{const w=innerWidth,h=innerHeight;const dt=J.step(rdt);if(st==='play'||st==='dead')upd(dt);else time+=rdt;render(w,h)});
function start(){document.body.classList.remove('titling');init();st='play';$('#title').classList.add('hide');$('#over').classList.add('hide');talkElder()}
$('#go').onclick=start;$('#retry').onclick=start;
const K={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',Space:'atk',KeyJ:'atk',KeyK:'dash',ShiftLeft:'dash'};
function nextDlg(){if(!dlg)return;dlg.i++;tone(500,.05,'sine',.04);if(dlg.i>=dlg.lines.length){const a=dlg.after;dlg=null;a&&a()}}
addEventListener('keydown',e=>{const k=K[e.code];if(!k||st==='title')return;e.preventDefault();if(dlg&&k==='atk'){nextDlg();return}keys[k]=1});addEventListener('keyup',e=>{const k=K[e.code];if(k&&k!=='atk'&&k!=='dash')keys[k]=0});
document.querySelectorAll('.pb').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(dlg){nextDlg();return}keys[k]=1;b.classList.add('on')});['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>b.classList.remove('on')))});
c.addEventListener('pointerdown',e=>{if(st!=='play')return;if(dlg){nextDlg();return}if(e.clientX<innerWidth*.62&&(touch||e.pointerType!=='mouse')){joy={id:e.pointerId,ox:e.clientX,oy:e.clientY,dx:0,dy:0};c.setPointerCapture(e.pointerId)}});
c.addEventListener('pointermove',e=>{if(joy&&joy.id===e.pointerId){let dx=(e.clientX-joy.ox)/48,dy=(e.clientY-joy.oy)/48;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joy.dx=dx;joy.dy=dy}});
['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,e=>{if(joy&&joy.id===e.pointerId)joy=null}));
document.fonts.load('16px Cz');
window.__g={get st(){return st},get pl(){return pl},get en(){return en},get shards(){return shards},get key(){return keyN},tp:(a,b)=>{pl.x=a*T;pl.y=b*T},set:(k,v)=>keys[k]=v,get dlg(){return dlg},next:nextDlg,get boss(){return boss},start,get joy(){return joy}};
