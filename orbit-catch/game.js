// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
import {Juice,ease,bloom} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();let time=0,pulse=0,lines=[];
const PAL=[['#ffb27a','#c4562f'],['#8fd3ff','#2e6fb0'],['#c9a6ff','#6a3fb5'],['#ffd86e','#b3801a'],['#7fe3c0','#1f8a6a'],['#ff8fb0','#b03a62']];
let st='title',P=[],b,cam={x:0,y:0},score=0,best=store.get('oc-best'),tr=[],cur=0,fly=0,burst=[];
const stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),z:.2+Math.random()*.6,s:Math.random()*1.6+.4}));
function mk(prev,i){const r=40+Math.random()*26,ang=-Math.PI/2+(Math.random()-.5)*1.5,d=210+Math.random()*80+r;
  return{x:prev.x+Math.cos(ang)*d,y:prev.y+Math.sin(ang)*d,r,col:PAL[i%PAL.length],w:(2.4-r/50)*(Math.random()<.5?1:-1)}}
function reset(){P=[{x:0,y:0,r:56,col:PAL[0],w:2}];for(let i=1;i<5;i++)P.push(mk(P[i-1],i));cur=0;score=0;tr=[];burst=[];
  b={a:Math.PI,dir:1,fly:false,x:0,y:0,vx:0,vy:0,t:0};b.dir=P[0].w>0?1:-1;orbitPos();cam.x=P[0].x;cam.y=-innerHeight*.22}
function orbitPos(){const p=P[cur];b.x=p.x+Math.cos(b.a)*(p.r+20);b.y=p.y+Math.sin(b.a)*(p.r+20)}
function release(){if(st!=='play'||b.fly)return;const p=P[cur],sp=440;b.fly=true;b.t=0;b.vx=-Math.sin(b.a)*b.dir*sp;b.vy=Math.cos(b.a)*b.dir*sp;tone(380,.2,'sine',.06,1.8);J.add(.1);J.burst(b.x,b.y,{n:8,col:'#ffe9b0',speed:120,angle:Math.atan2(-b.vy,-b.vx),spread:.7,life:.4});J.ring(b.x,b.y,{col:'#ffe9b0',r1:34,life:.3,w:3})}
function over(){st='dead';fly=0;J.fb('large',b.x,b.y,'#ff8f8f');tone(140,.6,'sawtooth',.07,.4);setTimeout(()=>{const nb=score>best;if(nb){best=score;store.set('oc-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best orbit.':'Best: '+best;$('#over').classList.remove('hide');st='over'},700)}
loop(rdt=>{
  const w=innerWidth,h=innerHeight,dt=J.step(rdt);time+=rdt;x.clearRect(0,0,w,h);J.begin(x,w,h);
  if(st==='play'||st==='title'){
    if(!b.fly){b.a+=b.dir*Math.abs(P[cur].w)*.7*dt;orbitPos()}
    else{b.x+=b.vx*dt;b.y+=b.vy*dt;b.t+=dt;
      for(let i=cur+1;i<P.length;i++){const p=P[i],d=Math.hypot(b.x-p.x,b.y-p.y);
        if(d<p.r+34){cur=i;b.fly=false;b.a=Math.atan2(b.y-p.y,b.x-p.x);b.dir=Math.sign(b.vx*(b.y-p.y)-b.vy*(b.x-p.x))||1;score++;$('#sc').textContent=score;tone(520+score*18,.3,'triangle',.08);
          p.pop=0;const cc=p.col[0];J.fb('medium',b.x,b.y,cc);J.ring(p.x,p.y,{col:cc,r0:p.r,r1:p.r+110,life:.6,w:6});J.burst(p.x,p.y,{n:22,col:[cc,'#fff7dc'],speed:180,life:.8,size:5});J.zoom=.03;if(score%5===0)J.text(p.x,p.y-p.r-30,score+' planets',{col:'#ffe9b0',size:26,font:'Instrument Serif,serif'});
          while(P.length<cur+5)P.push(mk(P[P.length-1],P.length));break}}
      if(st==='play'&&(b.t>2.6||Math.hypot(b.x-P[cur].x,b.y-P[cur].y)>900))over()}
    if(st==='title'&&b.fly)b.fly=false}
  const T=P[cur];cam.x+=(T.x-cam.x)*Math.min(1,dt*3);cam.y+=(T.y-h*.22-cam.y)*Math.min(1,dt*3);
  const sx=px=>px-cam.x+w/2,sy=py=>py-cam.y+h/2;
  for(let k=0;k<3;k++){const nx=((k*.37+.2)*w-cam.x*.06*(k+1))%(w*1.5),ny=(k*.31+.15)*h-cam.y*.05*(k+1)+Math.sin(time*.2+k)*12,ng=x.createRadialGradient(nx,ny,0,nx,ny,w*.7);ng.addColorStop(0,['rgba(120,80,200,.16)','rgba(60,120,200,.13)','rgba(200,90,130,.1)'][k]);ng.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=ng;x.fillRect(0,0,w,h)}
  stars.forEach(s=>{x.fillStyle='rgba(243,236,216,'+((.25+s.z*.5)*(.6+.4*Math.sin(time*2+s.x*40)))+')';const px=((s.x*w*1.4-cam.x*s.z*.25)%(w*1.4)+w*1.4)%(w*1.4)-w*.2,py=((s.y*h*1.4-cam.y*s.z*.25)%(h*1.4)+h*1.4)%(h*1.4)-h*.2;x.beginPath();x.arc(px,py,s.s*s.z,0,6.3);x.fill()});
  P.forEach((p,i)=>{if(i<cur-1)return;const X=sx(p.x),Y=sy(p.y);p.pop=(p.pop??1)+0;if(p.pop<1)p.pop=Math.min(1,p.pop+rdt*3);const sc=1+.18*(1-ease.out(p.pop))*Math.sin(p.pop*9)*-1+(p.pop<1?.12*(1-p.pop):0);x.save();x.translate(X,Y);x.scale(sc,sc);x.translate(-X,-Y);const hl=x.createRadialGradient(X,Y,p.r*.8,X,Y,p.r*2.1);hl.addColorStop(0,p.col[0]+'55');hl.addColorStop(1,p.col[0]+'00');x.fillStyle=hl;x.beginPath();x.arc(X,Y,p.r*2.1,0,6.3);x.fill();
    x.strokeStyle='rgba(242,196,109,.28)';x.lineWidth=1.5;x.setLineDash([3,7]);x.beginPath();x.arc(X,Y,p.r+34,0,6.3);x.stroke();x.setLineDash([]);
    const g=x.createRadialGradient(X-p.r*.35,Y-p.r*.4,p.r*.1,X,Y,p.r);g.addColorStop(0,p.col[0]);g.addColorStop(1,p.col[1]);x.fillStyle=g;x.beginPath();x.arc(X,Y,p.r,0,6.3);x.fill();
    x.save();x.beginPath();x.arc(X,Y,p.r,0,6.3);x.clip();x.strokeStyle='rgba(255,255,255,.13)';x.lineWidth=p.r*.14;for(let k=-2;k<=2;k++){const o=((time*14*Math.sign(p.w)+k*p.r*.38)%(p.r*.76))+0;x.beginPath();x.ellipse(X,Y+k*p.r*.38*.8,p.r*1.1,p.r*.16,-.3,0,6.3);x.stroke()}const sh=x.createRadialGradient(X+p.r*.5,Y+p.r*.5,p.r*.3,X+p.r*.5,Y+p.r*.5,p.r*1.5);sh.addColorStop(0,'rgba(0,0,20,0)');sh.addColorStop(1,'rgba(0,0,20,.55)');x.fillStyle=sh;x.fillRect(X-p.r,Y-p.r,p.r*2,p.r*2);x.restore();x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(X-p.r*.3,Y-p.r*.32,p.r*.3,0,6.3);x.fill();
    if(i===cur+1||i===cur&&0){x.strokeStyle='rgba(243,236,216,.55)';x.lineWidth=2;x.beginPath();x.arc(X,Y,p.r+34+Math.sin(time*4)*3,0,6.3);x.stroke()}x.restore()});
  if(b.fly&&Math.random()<.9)J.burst(b.x,b.y,{n:1,col:'#ffe9b0',speed:14,life:.5,size:6,drag:.9});
  const bx=sx(b.x),by=sy(b.y),bp=1+.12*Math.sin(time*9);x.save();x.globalCompositeOperation='lighter';const bg=x.createRadialGradient(bx,by,0,bx,by,38*bp);bg.addColorStop(0,'rgba(255,240,200,.95)');bg.addColorStop(.3,'rgba(255,200,120,.35)');bg.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=bg;x.beginPath();x.arc(bx,by,38*bp,0,6.3);x.fill();x.restore();x.fillStyle='#fffbea';x.beginPath();x.arc(bx,by,7,0,6.3);x.fill();
  x.save();x.translate(w/2-cam.x,h/2-cam.y);J.draw(x);x.restore();J.end(x);bloom(c,x,.45);
});
function start(){reset();st='play';$('#sc').textContent=0;$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;release()});
addEventListener('keydown',e=>{if(e.code==='Space')st==='play'?release():st==='title'&&start()});
reset();window.__g={get st(){return st},get score(){return score},release,start,get ang(){return b.a},get tgt(){const p=P[cur+1];return Math.atan2(p.y-b.y,p.x-b.x)},get vang(){return Math.atan2(b.dir*Math.cos(b.a),-b.dir*Math.sin(b.a))},get fly(){return b.fly}};
