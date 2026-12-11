// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// Pomo: an original character made of layers. Springs move the ears, tail and scarf; eyes follow your finger.
import {$,fit,tone,loop} from '../shared/kit.js';
import {Juice} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,K=calm?.35:1;
const sp=(p=0)=>({p,v:0}),step=(s,t,k,d,dt)=>{s.v+=((t-s.p)*k-s.v*d)*dt;s.p+=s.v*dt};
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ptr={x:innerWidth/2,y:innerHeight/2,down:0,drag:0};
const lookX=sp(),lookY=sp(),tilt=sp(),sq=sp(),earL=sp(),earR=sp(),bx=sp(),by=sp(),arm=sp();
const tail=Array.from({length:8},()=>sp()),scarf=Array.from({length:4},()=>sp());
let T=0,mood='idle',mt=0,oh=0,blink=0,nb=2.5,happy=0,hvx=0,lastHX=0,sleepZ=0,shown=0;
const motes=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),s:.5+Math.random()*1.6,p:Math.random()*6,v:.01+Math.random()*.02}));
const stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random()*.55,s:Math.random()*1.4+.3,p:Math.random()*6}));
let w=0,h=0,S=1,cx=0,cy=0;
function lay(){w=innerWidth;h=innerHeight;S=Math.min(w/330,h/640);cx=w/2;cy=h*.56}
addEventListener('resize',lay);lay();
// head position in screen px (for hit tests)
const headP=()=>({x:cx+bx.p*S+lookX.p*.6*S,y:cy-34*S+by.p*S,r:92*S});
function setMood(m){mood=mood===m?'idle':m;mt=0;document.querySelectorAll('.act').forEach(b=>b.classList.toggle('on',b.dataset.m===mood));if(mood==='wave')tone(660,.12,'sine',.06,1.3)}
function poke(px,py){oh=.7;sq.v=-3.2;happy=Math.min(1.5,happy+.5);const f=[520,600,700][Math.random()*3|0];tone(f,.16,'triangle',.08,1.5);J.burst(px,py,{n:9,col:['#ffd1dc','#fff3d0','#ff8aa0'],speed:120,g:-60,life:.9,size:4,spread:2.6,angle:-1.57,drag:.97})}
document.querySelectorAll('.act').forEach(b=>b.addEventListener('pointerdown',e=>{e.stopPropagation();setMood(b.dataset.m);$('#hint').classList.add('gone')}));
addEventListener('pointerdown',e=>{if(e.target.closest('.act,.back'))return;ptr.x=e.clientX;ptr.y=e.clientY;ptr.down=1;const hd=headP();ptr.drag=Math.hypot(e.clientX-hd.x,e.clientY-hd.y)<hd.r;ptr.moved=0;$('#hint').classList.add('gone');if(mood==='sleep'){mood='idle';document.querySelectorAll('.act').forEach(q=>q.classList.remove('on'))}});
addEventListener('pointermove',e=>{ptr.moved=(ptr.moved||0)+Math.abs(e.movementX||0)+Math.abs(e.movementY||0);ptr.x=e.clientX;ptr.y=e.clientY});
addEventListener('pointerup',e=>{if(ptr.down&&ptr.moved<14&&!e.target.closest('.act,.back'))poke(e.clientX,e.clientY);ptr.down=0;ptr.drag=0});
// ---------- drawing helpers ----------
const OUT='#5a2d3a';
function blob(path,fill,lw=4){x.fillStyle=fill;x.fill(path);x.lineWidth=lw;x.strokeStyle=OUT;x.lineJoin='round';x.stroke(path)}
function sky(){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d1342');g.addColorStop(.45,'#5b2a78');g.addColorStop(.75,'#d8567a');g.addColorStop(1,'#ff9a6e');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(const s of stars){x.fillStyle='rgba(255,240,220,'+(.35+.4*Math.sin(T*1.5+s.p))+')';x.beginPath();x.arc(s.x*w,s.y*h,s.s,0,6.3);x.fill()}
 const sg=x.createRadialGradient(w*.5,h*.72,0,w*.5,h*.72,w*.7);sg.addColorStop(0,'rgba(255,214,160,.85)');sg.addColorStop(.25,'rgba(255,160,120,.35)');sg.addColorStop(1,'rgba(255,140,110,0)');x.fillStyle=sg;x.fillRect(0,0,w,h);
 x.fillStyle='#ffe3b5';x.beginPath();x.arc(w*.5,h*.72,w*.13,0,6.3);x.fill();
 const px=(ptr.x/w-.5);
 [[.8,'#3a1d57',34,.012],[.86,'#2a1442',50,.02],[.93,'#1b0d30',70,.03]].forEach(([y0,col,amp,par],k)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,h);for(let i=0;i<=24;i++){const X=i/24*w;x.lineTo(X,h*y0-Math.sin(i*.7+k*2)*amp*.45-Math.sin(i*1.9+k)*amp*.2-px*w*par*12)}x.lineTo(w,h);x.fill()});
 for(const m of motes){const X=(m.x*w+Math.sin(T*.5+m.p)*20),Y=((m.y-T*m.v)%1+1)%1*h;const a=.35+.35*Math.sin(T*2+m.p);x.fillStyle='rgba(255,230,160,'+a+')';x.beginPath();x.arc(X,Y,m.s*S*1.4,0,6.3);x.fill()}}
// ---------- the character (all drawn in local units, scaled by S) ----------
function chain(base,seg,len,wid,col,tipCol){x.save();let px=base.x,py=base.y,a=base.a;const pts=[[px,py]];seg.forEach(s=>{a+=s.p;px+=Math.cos(a)*len;py+=Math.sin(a)*len;pts.push([px,py])});
 for(let i=pts.length-1;i>=1;i--){const t=i/pts.length,r=wid*(1-t*.55);const mid=i===pts.length-1&&tipCol;x.strokeStyle=OUT;x.lineWidth=r*2+8;x.lineCap='round';x.beginPath();x.moveTo(pts[i-1][0],pts[i-1][1]);x.lineTo(pts[i][0],pts[i][1]);x.stroke()}
 for(let i=pts.length-1;i>=1;i--){const t=i/pts.length,r=wid*(1-t*.55);x.strokeStyle=(i>=pts.length-2&&tipCol)?tipCol:col;x.lineWidth=r*2;x.lineCap='round';x.beginPath();x.moveTo(pts[i-1][0],pts[i-1][1]);x.lineTo(pts[i][0],pts[i][1]);x.stroke()}x.restore();return pts}
function ear(side,a){x.save();x.translate(side*52,-142);x.rotate(a);const p=new Path2D();p.moveTo(-26,6);p.quadraticCurveTo(-30,-52,side*6,-84);p.quadraticCurveTo(36,-46,28,6);p.closePath();blob(p,'#ff9d5a');const q=new Path2D();q.moveTo(-12,0);q.quadraticCurveTo(-14,-34,side*4,-56);q.quadraticCurveTo(16,-30,14,0);q.closePath();x.fillStyle='#ff8aa0';x.fill(q);x.restore()}
function eye(side,lk){const ex=side*34,ey=-62;x.save();x.translate(ex,ey);const bl=1-blink,sleepy=mood==='sleep',hap=happy>.4||mood==='wave'||mood==='dance';
 if(sleepy||hap&&oh<=0){x.strokeStyle=OUT;x.lineWidth=5;x.lineCap='round';x.beginPath();if(sleepy){x.arc(0,0,13,.15,Math.PI-.15)}else{x.arc(0,6,13,Math.PI+.25,-.25)}x.stroke();x.restore();return}
 const rx=15,ry=20*Math.max(.08,bl)*(oh>0?1.15:1);x.fillStyle='#2b1a3a';x.beginPath();x.ellipse(0,0,rx,ry,0,0,6.3);x.fill();
 const ox=clamp(lk.x*.55,-5,5),oy=clamp(lk.y*.55,-6,6);x.fillStyle='#7a5ad0';x.beginPath();x.ellipse(ox*.5,oy*.6+4*bl,rx*.78,ry*.62,0,0,6.3);x.fill();
 x.fillStyle='#fff';x.beginPath();x.arc(ox+4,oy-ry*.4,5.2*bl+.5,0,6.3);x.fill();x.beginPath();x.arc(ox-5,oy+ry*.35,2.4*bl+.2,0,6.3);x.fill();x.restore()}
function mouth(){x.save();x.translate(0,-30);x.strokeStyle=OUT;x.lineWidth=4;x.lineCap='round';
 if(oh>0){x.fillStyle='#7a2a3a';x.beginPath();x.ellipse(0,4,9,11,0,0,6.3);x.fill();x.stroke();x.fillStyle='#ff8aa0';x.beginPath();x.ellipse(0,9,5,4,0,0,6.3);x.fill()}
 else if(mood==='sleep'){x.beginPath();x.arc(0,2,5,0,6.3);x.stroke()}
 else if(happy>.4||mood==='wave'||mood==='dance'){x.fillStyle='#7a2a3a';x.beginPath();x.moveTo(-13,0);x.quadraticCurveTo(0,26,13,0);x.closePath();x.fill();x.stroke();x.fillStyle='#ff8aa0';x.beginPath();x.ellipse(0,12,6,4,0,0,6.3);x.fill()}
 else{x.beginPath();x.moveTo(-10,0);x.quadraticCurveTo(-5,8,0,2);x.quadraticCurveTo(5,8,10,0);x.stroke()}x.restore()}
function pomo(){
 const dance=mood==='dance',sl=mood==='sleep',wv=mood==='wave';
 x.save();x.translate(cx,cy);x.scale(S,S);
 // shadow
 x.fillStyle='rgba(20,5,30,.35)';x.beginPath();x.ellipse(bx.p*.4,150,86+Math.abs(by.p)*.3,14,0,0,6.3);x.fill();
 x.translate(bx.p,by.p);
 const br=Math.sin(T*(sl?1:1.9))*(sl?4:3)*K,sqz=sq.p;x.scale(1-sqz*.25,1+sqz*.35);x.translate(0,br*.5-sqz*40);
 // tail
 const tp=chain({x:56,y:112,a:-.75},tail.map(s=>s),21,17,'#ff9d5a','#fff1dc');
 // body
 const body=new Path2D();body.moveTo(-72,150);body.bezierCurveTo(-90,60,-62,10,0,8);body.bezierCurveTo(62,10,90,60,72,150);body.closePath();blob(body,'#ffb066');
 x.fillStyle='#fff1dc';x.beginPath();x.ellipse(0,92,40,52,0,0,6.3);x.fill();
 // feet
 for(const s of[-1,1]){const f=new Path2D();f.ellipse(s*34,148,30,14,0,0,6.3);blob(f,'#ff9d5a')}
 // left arm (static) and right arm (wave)
 const al=new Path2D();al.ellipse(-70,78,16,36,.25,0,6.3);blob(al,'#ffb066');
 x.save();x.translate(68,52);const ra=wv?-2.4+Math.sin(T*10)*.35:dance?-2.2+Math.sin(T*5.5)*.5:arm.p+.2;x.rotate(ra);const ar=new Path2D();ar.ellipse(0,32,16,36,0,0,6.3);blob(ar,'#ffb066');x.restore();
 if(dance){x.save();x.translate(-66,52);x.rotate(2.2+Math.sin(T*5.5+1.5)*.5);const ar2=new Path2D();ar2.ellipse(0,32,16,36,0,0,6.3);blob(ar2,'#ffb066');x.restore()}
 // scarf tail
 chain({x:-34,y:20,a:Math.PI*.78},scarf.map(s=>s),16,12,'#2fbfa5',null);
 // head group
 x.save();x.translate(lookX.p*.6,-34+(sl?10:0));x.rotate(tilt.p);
 x.save();x.translate(0,70);ear(-1,-.15+earL.p);ear(1,.15+earR.p);x.restore();
 const hd=new Path2D();hd.moveTo(-96,-4);hd.bezierCurveTo(-110,-100,-60,-132,0,-132);hd.bezierCurveTo(60,-132,110,-100,96,-4);hd.bezierCurveTo(88,34,40,44,0,44);hd.bezierCurveTo(-40,44,-88,34,-96,-4);hd.closePath();
 x.save();x.translate(0,70);x.translate(0,-70);blob(hd,'#ffb066');x.restore();
 x.fillStyle='#fff1dc';x.beginPath();x.ellipse(0,-6,62,38,0,0,6.3);x.fill();
 // cheek fluff
 for(const s of[-1,1]){x.fillStyle='#ffb066';x.strokeStyle=OUT;x.lineWidth=3.5;x.beginPath();x.moveTo(s*90,-24);x.lineTo(s*108,-18);x.lineTo(s*92,-8);x.lineTo(s*106,2);x.lineTo(s*86,6);x.stroke()}
 // face (eyes follow)
 const lk={x:lookX.p,y:lookY.p};x.save();x.translate(lookX.p*.35,lookY.p*.35);eye(-1,lk);eye(1,lk);
 for(const s of[-1,1]){x.fillStyle='rgba(255,120,140,.5)';x.beginPath();x.ellipse(s*56,-34,14,8,0,0,6.3);x.fill()}
 x.fillStyle='#5a2d3a';x.beginPath();x.moveTo(-6,-44);x.quadraticCurveTo(0,-38,6,-44);x.quadraticCurveTo(0,-50,-6,-44);x.fill();mouth();x.restore();
 x.restore();
 // scarf front
 const sc=new Path2D();sc.moveTo(-70,18);sc.quadraticCurveTo(0,52,70,18);sc.lineTo(66,40);sc.quadraticCurveTo(0,74,-66,40);sc.closePath();blob(sc,'#2fbfa5');
 x.strokeStyle='#1f8f7c';x.lineWidth=5;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*20,28+Math.abs(i)*0);x.lineTo(i*20+6,56-Math.abs(i)*3);x.stroke()}
 x.restore()}
// ---------- loop ----------
loop(rdt=>{T+=rdt;const dt=J.step(rdt);w=innerWidth;h=innerHeight;mt+=dt;
 const d=Math.min(devicePixelRatio||1,2);x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
 // targets
 const hd=headP(),tx=ptr.drag?clamp((ptr.x-cx)/S*.5,-34,34):clamp((ptr.x-hd.x)/S*.12,-16,16),ty=ptr.drag?clamp((ptr.y-hd.y)/S*.4,-18,24):clamp((ptr.y-hd.y)/S*.1,-10,12);
 const sl=mood==='sleep',idle=sl?0:1;
 step(lookX,sl?0:tx,90,12,dt);step(lookY,sl?10:ty,90,12,dt);step(tilt,clamp(lookX.p*.006,-.22,.22)+(sl?.12:0)+(mood==='dance'?Math.sin(T*5.5)*.1*K:0),70,9,dt);
 step(sq,0,160,9,dt);
 const dx=mood==='dance'?Math.sin(T*5.5)*22*K:0,dy=mood==='dance'?-Math.abs(Math.sin(T*5.5))*20*K:0;step(bx,dx,110,11,dt);step(by,dy,140,9,dt);
 const hv=(lookX.p-lastHX)/Math.max(dt,.001);lastHX=lookX.p;hvx=lerp(hvx,hv,.3);const bv=bx.v;
 step(earL,clamp(-hvx*.004-bv*.004,-.7,.7)+(sl?.35:0)+(oh>0?-.2:0)+Math.sin(T*2.2)*.03*K*idle,120,7,dt);step(earR,clamp(-hvx*.004-bv*.004,-.7,.7)-(sl?.35:0)+(oh>0?.2:0)+Math.sin(T*2.2+1)*.03*K*idle,120,7,dt);
 step(arm,mood==='idle'?.12+Math.sin(T*1.8)*.06*K:.25,60,8,dt);
 tail.forEach((s,i)=>{const sw=(mood==='dance'?Math.sin(T*5.5-i*.5)*.34:Math.sin(T*1.8-i*.55)*(.09+i*.012))*K*idle;step(s,(i?.13:.3)+sw-bv*.0016,70-i*4,5,dt)});
 scarf.forEach((s,i)=>{step(s,Math.sin(T*3-i*.7)*.12*K-bv*.0025+(i?-.05:0),90,6,dt)});
 happy=Math.max(0,happy-dt*.35);if(ptr.down&&ptr.drag)happy=Math.min(1.4,happy+dt*.9);oh=Math.max(0,oh-dt);
 nb-=dt;if(nb<=0){blink=1;nb=2+Math.random()*3.5}blink=Math.max(0,blink-dt*7);if(sl)blink=0;
 if(sl&&((T*1.2|0)!==shown)){shown=T*1.2|0;J.text&&J.text(cx+60*S,cy-190*S,'z',{col:'#d9ccff',size:26,font:'Nunito,sans-serif'})}
 if(mood==='wave'&&mt>3.2)setMood('wave');if(mood==='dance'&&mt>7)setMood('dance');
 if(mood==='dance'&&((T*5.5/Math.PI|0)!==shown)){shown=T*5.5/Math.PI|0;if(Math.random()<.5)J.burst(cx+bx.p*S,cy-150*S,{n:5,col:['#ffd1dc','#fff3d0','#9de8ff'],speed:110,g:40,life:.9,size:4,spread:3,angle:-1.57})}
 sky();pomo();J.draw(x)});
window.__g={get mood(){return mood},poke:()=>poke(cx,cy-120*S),set:setMood};
