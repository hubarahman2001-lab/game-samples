// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,fit,tone,store,loop} from '../shared/kit.js';
import {Juice,ease} from '../shared/juice.js';
import {create} from './view3d.js';
const c=$('#c'),x=c.getContext('2d');fit(c);const J=new Juice();let T=0;
const R=[15,21,28,36,45,56,68,82],COL=[['#ff8fb8','#e0457f'],['#ffb36b','#e57d1f'],['#ffe36b','#e0b400'],['#9be26b','#4aab22'],['#5fe3c4','#12a58a'],['#6bb8ff','#2a6fd6'],['#b08cff','#6a3fd6'],['#ff7f7f','#d63a3a']];
const view=create($('#gl'),COL);let st='title',B=[],score=0,best=store.get('jd-best'),mx=200,nxt=0,cool=0,warn=0,pop=[],sq=[];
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
loop(rdt=>{const g=geo(),w=innerWidth,h=innerHeight,dt=J.step(rdt);T+=rdt;x.setTransform(1,0,0,1,0,0);{const d=Math.min(devicePixelRatio||1,2);x.setTransform(d,0,0,d,0,0)}x.clearRect(0,0,w,h);cool-=dt;J.begin(x,w,h);

  if(st==='play'){for(let s=0;s<3;s++)step(dt/3);
    const over=B.some(b=>b.age>1.2&&b.y-rad(b.l)<g.line&&Math.hypot(b.vx,b.vy)<60);warn=over?warn+dt:Math.max(0,warn-dt*2);if(warn>2.2)end()}
  const ghost=((st==='play'&&cool<=0)||st==='title')?(()=>{const r=rad(nxt),px=Math.max(g.L+r,Math.min(g.R-r,mx));return{x:px,y:g.top+r-6,l:nxt,sq:0}})():null;
  view.frame(T,rdt,B,rad,g,ghost,[0,0],warn);
  J.draw(x);J.end(x)});
function end(){st='over';J.add(.9);tone(150,.6,'sawtooth',.07,.4);const nb=score>best;if(nb){best=score;store.set('jd-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best squish.':'Best: '+best;$('#over').classList.remove('hide')}
function start(){B=[];score=0;warn=0;nxt=0;cool=0;J.p=[];$('#sc').textContent=0;st='play';$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointermove',e=>mx=e.clientX);
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;mx=e.clientX;drop()});
addEventListener('pointerup',e=>{});
addEventListener('keydown',e=>{if(e.code==='Space')drop()});
window.__g={get st(){return st},get score(){return score},get n(){return B.length},start,at:px=>{mx=px;cool=0;drop()}};
