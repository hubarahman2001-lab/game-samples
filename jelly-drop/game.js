// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
import {Juice,ease,bloom} from '../shared/juice.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();let T=0;const bub=Array.from({length:12},()=>({x:Math.random(),y:Math.random(),r:6+Math.random()*16,v:.02+Math.random()*.04,p:Math.random()*6}));
const R=[15,21,28,36,45,56,68,82],COL=[['#ff8fb8','#e0457f'],['#ffb36b','#e57d1f'],['#ffe36b','#e0b400'],['#9be26b','#4aab22'],['#5fe3c4','#12a58a'],['#6bb8ff','#2a6fd6'],['#b08cff','#6a3fd6'],['#ff7f7f','#d63a3a']];
let st='title',B=[],score=0,best=store.get('jd-best'),mx=200,nxt=0,cool=0,warn=0,pop=[],sq=[];
const geo=()=>{const w=Math.min(innerWidth-20,390),k=w/390,L=(innerWidth-w)/2;return{w,k,L,R:L+w,top:innerHeight*.22,bot:innerHeight-34,line:innerHeight*.22+70*k}};
const rad=l=>R[l]*geo().k;
function add(px,py,l){B.push({x:px,y:py,vx:0,vy:0,l,age:0,sq:0})}
function drop(){if(st!=='play'||cool>0)return;const g=geo(),r=rad(nxt);add(Math.max(g.L+r,Math.min(g.R-r,mx)),g.top+r-6,nxt);B[B.length-1].sq=-.18;nxt=Math.floor(Math.random()*4);cool=.55;tone(260,.1,'sine',.07,1.4)}
function step(dt){const g=geo();for(const b of B){b.age+=dt;b.vy+=1100*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.995;b.sv=(b.sv||0)+(-260*b.sq-8*(b.sv||0))*dt;b.sq+=b.sv*dt;const r=rad(b.l);
    if(b.x<g.L+r){b.x=g.L+r;b.vx*=-.2}if(b.x>g.R-r){b.x=g.R-r;b.vx*=-.2}if(b.y>g.bot-r){b.y=g.bot-r;b.vy*=-.15;b.vx*=.98}}
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(!a||!b||a.dead||b.dead)continue;const ra=rad(a.l),rb=rad(b.l),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01;
    if(d<ra+rb){if(a.l===b.l&&a.l<7){a.dead=b.dead=1;const nl=a.l+1;add((a.x+b.x)/2,(a.y+b.y)/2,nl);B[B.length-1].sq=.35;B[B.length-1].age=2;score+=(nl)*(nl+1);$('#sc').textContent=score;tone(320+nl*70,.3,'triangle',.09);
        const mxp=(a.x+b.x)/2,myp=(a.y+b.y)/2,cl=COL[nl][0];J.burst(mxp,myp,{n:10+nl*3,col:[cl,'#fff'],speed:150+nl*30,life:.7,size:5,g:300});J.ring(mxp,myp,{col:cl,r1:rad(nl)*1.8,w:5});J.fb(nl>4?'large':nl>2?'medium':'small',mxp,myp,cl);if(nl>3)J.text(mxp,myp-rad(nl),'+'+nl*(nl+1),{col:'#fff',size:24,font:'Nunito,sans-serif'});continue}
      const nx=dx/d,ny=dy/d,ov=ra+rb-d,ma=ra*ra,mb=rb*rb,t=ma+mb;a.x-=nx*ov*mb/t;a.y-=ny*ov*mb/t;b.x+=nx*ov*ma/t;b.y+=ny*ov*ma/t;
      const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const J=-(1.1)*rv/(1/ma+1/mb);a.vx-=J*nx/ma;a.vy-=J*ny/ma;b.vx+=J*nx/mb;b.vy+=J*ny/mb;a.sq=Math.min(.2,-rv/900);b.sq=a.sq}}}
  B=B.filter(b=>!b.dead)}
function jelly(px,py,l,sqz=0,a=1){const r=rad(l),k=geo().k;x.save();x.globalAlpha=a;x.translate(px,py+r*sqz*.5);x.scale(1+sqz,1-sqz);const g=x.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,COL[l][0]);g.addColorStop(1,COL[l][1]);
  x.fillStyle='#2b2a6b22';x.beginPath();x.ellipse(0,r*.1+4,r,r,0,0,6.3);x.fill();x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,6.3);x.fill();
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-r*.38,-r*.5,r*.26,r*.14,-.6,0,6.3);x.fill();
  const bl=(T*.9+l*1.3)%4>3.85?.15:1,su=Math.abs(sqz)>.12;x.fillStyle='#2b2a6b';x.beginPath();x.ellipse(-r*.3,-r*.02,r*.09,r*.09*bl*(su?1.4:1),0,0,6.3);x.ellipse(r*.3,-r*.02,r*.09,r*.09*bl*(su?1.4:1),0,0,6.3);x.fill();x.strokeStyle='#2b2a6b';x.lineWidth=Math.max(2,r*.06);x.lineCap='round';x.beginPath();if(su)x.arc(0,r*.22,r*.09,0,6.3);else x.arc(0,r*.12,r*.18,.15,Math.PI-.15);x.stroke();
  x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.arc(-r*.55,r*.2,r*.1,0,6.3);x.arc(r*.55,r*.2,r*.1,0,6.3);x.fill();x.restore()}
loop(rdt=>{const g=geo(),w=innerWidth,h=innerHeight,dt=J.step(rdt);T+=rdt;x.clearRect(0,0,w,h);cool-=dt;J.begin(x,w,h);
  bub.forEach(u=>{u.y-=u.v*rdt;if(u.y<-.05)u.y=1.05;const ux=u.x*w+Math.sin(T*.7+u.p)*10,uy=u.y*h;x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.arc(ux,uy,u.r,0,6.3);x.stroke();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(ux-u.r*.35,uy-u.r*.35,u.r*.2,0,6.3);x.fill()});

  if(st==='play'){for(let s=0;s<3;s++)step(dt/3);
    const over=B.some(b=>b.age>1.2&&b.y-rad(b.l)<g.line&&Math.hypot(b.vx,b.vy)<60);warn=over?warn+dt:Math.max(0,warn-dt*2);if(warn>2.2)end()}
  x.fillStyle='#ffffff99';x.beginPath();x.roundRect(g.L-6,g.top-4,g.w+12,g.bot-g.top+10,22);x.fill();x.strokeStyle='#ffffff';x.lineWidth=5;x.stroke();
  x.setLineDash([10,9]);x.strokeStyle=warn>0?'rgba(255,60,110,'+(.5+.5*Math.sin(performance.now()/110))+')':'#ff6fa588';x.lineWidth=3;x.beginPath();x.moveTo(g.L+6,g.line);x.lineTo(g.R-6,g.line);x.stroke();x.setLineDash([]);
  B.forEach(b=>jelly(b.x,b.y,b.l,b.sq));
  if(st==='play'||st==='title'){const r=rad(nxt),px=Math.max(g.L+r,Math.min(g.R-r,mx));x.strokeStyle='#2b2a6b33';x.lineWidth=2;x.setLineDash([4,8]);x.beginPath();x.moveTo(px,g.top+r*2);x.lineTo(px,g.bot);x.stroke();x.setLineDash([]);if(cool<=0)jelly(px,g.top+r-6,nxt,0,.95);else jelly(px,g.top+r-6,nxt,0,.3)}
  J.draw(x);J.end(x);bloom(c,x,.22)});
function end(){st='over';J.add(.9);tone(150,.6,'sawtooth',.07,.4);const nb=score>best;if(nb){best=score;store.set('jd-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best squish.':'Best: '+best;$('#over').classList.remove('hide')}
function start(){B=[];score=0;warn=0;nxt=0;cool=0;J.p=[];$('#sc').textContent=0;st='play';$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointermove',e=>mx=e.clientX);
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;mx=e.clientX;drop()});
addEventListener('pointerup',e=>{});
addEventListener('keydown',e=>{if(e.code==='Space')drop()});
window.__g={get st(){return st},get score(){return score},get n(){return B.length},start,at:px=>{mx=px;cool=0;drop()}};
