// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
const c=$('#c'),x=c.getContext('2d');fit(c);
const PAL=[['#ffb27a','#c4562f'],['#8fd3ff','#2e6fb0'],['#c9a6ff','#6a3fb5'],['#ffd86e','#b3801a'],['#7fe3c0','#1f8a6a'],['#ff8fb0','#b03a62']];
let st='title',P=[],b,cam={x:0,y:0},score=0,best=store.get('oc-best'),tr=[],cur=0,fly=0,burst=[];
const stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),z:.2+Math.random()*.6,s:Math.random()*1.6+.4}));
function mk(prev,i){const r=40+Math.random()*26,ang=-Math.PI/2+(Math.random()-.5)*1.5,d=210+Math.random()*80+r;
  return{x:prev.x+Math.cos(ang)*d,y:prev.y+Math.sin(ang)*d,r,col:PAL[i%PAL.length],w:(2.4-r/50)*(Math.random()<.5?1:-1)}}
function reset(){P=[{x:0,y:0,r:56,col:PAL[0],w:2}];for(let i=1;i<5;i++)P.push(mk(P[i-1],i));cur=0;score=0;tr=[];burst=[];
  b={a:Math.PI,dir:1,fly:false,x:0,y:0,vx:0,vy:0,t:0};b.dir=P[0].w>0?1:-1;orbitPos();cam.x=P[0].x;cam.y=-innerHeight*.22}
function orbitPos(){const p=P[cur];b.x=p.x+Math.cos(b.a)*(p.r+20);b.y=p.y+Math.sin(b.a)*(p.r+20)}
function release(){if(st!=='play'||b.fly)return;const p=P[cur],sp=440;b.fly=true;b.t=0;b.vx=-Math.sin(b.a)*b.dir*sp;b.vy=Math.cos(b.a)*b.dir*sp;tone(380,.2,'sine',.06,1.8)}
function over(){st='dead';fly=0;tone(140,.6,'sawtooth',.07,.4);setTimeout(()=>{const nb=score>best;if(nb){best=score;store.set('oc-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best orbit.':'Best: '+best;$('#over').classList.remove('hide');st='over'},700)}
loop(dt=>{
  const w=innerWidth,h=innerHeight;x.clearRect(0,0,w,h);
  if(st==='play'||st==='title'){
    if(!b.fly){b.a+=b.dir*Math.abs(P[cur].w)*.7*dt;orbitPos()}
    else{b.x+=b.vx*dt;b.y+=b.vy*dt;b.t+=dt;
      for(let i=cur+1;i<P.length;i++){const p=P[i],d=Math.hypot(b.x-p.x,b.y-p.y);
        if(d<p.r+34){cur=i;b.fly=false;b.a=Math.atan2(b.y-p.y,b.x-p.x);b.dir=Math.sign(b.vx*(b.y-p.y)-b.vy*(b.x-p.x))||1;score++;$('#sc').textContent=score;tone(520+score*18,.3,'triangle',.08);
          for(let k=0;k<14;k++){const q=Math.random()*6.28;burst.push({x:p.x+Math.cos(q)*p.r,y:p.y+Math.sin(q)*p.r,vx:Math.cos(q)*90,vy:Math.sin(q)*90,t:0})}
          while(P.length<cur+5)P.push(mk(P[P.length-1],P.length));break}}
      if(st==='play'&&(b.t>2.6||Math.hypot(b.x-P[cur].x,b.y-P[cur].y)>900))over()}
    if(st==='title'&&b.fly)b.fly=false}
  const T=P[cur];cam.x+=(T.x-cam.x)*Math.min(1,dt*3);cam.y+=(T.y-h*.22-cam.y)*Math.min(1,dt*3);
  const sx=px=>px-cam.x+w/2,sy=py=>py-cam.y+h/2;
  stars.forEach(s=>{x.fillStyle='rgba(243,236,216,'+(.25+s.z*.5)+')';const px=((s.x*w*1.4-cam.x*s.z*.25)%(w*1.4)+w*1.4)%(w*1.4)-w*.2,py=((s.y*h*1.4-cam.y*s.z*.25)%(h*1.4)+h*1.4)%(h*1.4)-h*.2;x.beginPath();x.arc(px,py,s.s*s.z,0,6.3);x.fill()});
  P.forEach((p,i)=>{if(i<cur-1)return;const X=sx(p.x),Y=sy(p.y);
    x.strokeStyle='rgba(242,196,109,.28)';x.lineWidth=1.5;x.setLineDash([3,7]);x.beginPath();x.arc(X,Y,p.r+34,0,6.3);x.stroke();x.setLineDash([]);
    const g=x.createRadialGradient(X-p.r*.35,Y-p.r*.4,p.r*.1,X,Y,p.r);g.addColorStop(0,p.col[0]);g.addColorStop(1,p.col[1]);x.fillStyle=g;x.beginPath();x.arc(X,Y,p.r,0,6.3);x.fill();
    x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.arc(X-p.r*.3,Y-p.r*.3,p.r*.55,0,6.3);x.fill();
    if(i===cur+1||i===cur&&0){x.strokeStyle='rgba(243,236,216,.55)';x.lineWidth=2;x.beginPath();x.arc(X,Y,p.r+34,0,6.3);x.stroke()}});
  tr.push({x:b.x,y:b.y,t:0});tr=tr.filter(q=>(q.t+=dt)<.5);
  tr.forEach(q=>{x.fillStyle='rgba(255,247,220,'+(.5-q.t)+')';x.beginPath();x.arc(sx(q.x),sy(q.y),5*(1-q.t*1.5),0,6.3);x.fill()});
  const bg=x.createRadialGradient(sx(b.x),sy(b.y),0,sx(b.x),sy(b.y),26);bg.addColorStop(0,'rgba(255,247,220,.9)');bg.addColorStop(1,'rgba(255,247,220,0)');x.fillStyle=bg;x.beginPath();x.arc(sx(b.x),sy(b.y),26,0,6.3);x.fill();x.fillStyle='#fff7dc';x.beginPath();x.arc(sx(b.x),sy(b.y),7,0,6.3);x.fill();
  burst=burst.filter(q=>{q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;x.fillStyle='rgba(255,230,160,'+(1-q.t*1.6)+')';x.beginPath();x.arc(sx(q.x),sy(q.y),2.5,0,6.3);x.fill();return q.t<.6});
});
function start(){reset();st='play';$('#sc').textContent=0;$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;release()});
addEventListener('keydown',e=>{if(e.code==='Space')st==='play'?release():st==='title'&&start()});
reset();window.__g={get st(){return st},get score(){return score},release,start,get ang(){return b.a},get tgt(){const p=P[cur+1];return Math.atan2(p.y-b.y,p.x-b.x)},get vang(){return Math.atan2(b.dir*Math.cos(b.a),-b.dir*Math.sin(b.a))},get fly(){return b.fly}};
