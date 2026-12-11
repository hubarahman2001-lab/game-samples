// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// Game-feel kit: trauma shake, hit-stop, tiered feedback, glow particles, rings, floating text, tweens.
// Patterns follow gamedev-skills "game-feel" (Apache-2.0) and the easing rules in emilkowalski/skills STANDARDS.md (MIT).
import {store} from './kit.js';
export const ease={out:t=>1-Math.pow(1-t,3),inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,back:t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},elastic:t=>t<=0?0:t>=1?1:Math.pow(2,-10*t)*Math.sin((t*10-.75)*2.0944)+1};
const spr={};function sprite(col){if(spr[col])return spr[col];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.25,col);r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return spr[col]=c}
export class Juice{
 constructor(){this.trauma=0;this.p=[];this.rings=[];this.txt=[];this.stop=0;this.zoom=0;this.flash=0;this.flashCol='#fff';this.ts=1;this.k=store.get('gs-shake',1)}
 step(rdt){this.trauma=Math.max(0,this.trauma-rdt*1.4);this.zoom*=Math.pow(.02,rdt);this.flash=Math.max(0,this.flash-rdt*4);if(this.stop>0){this.stop-=rdt;this.up(rdt);return 0}this.up(rdt);return rdt*this.ts}
 up(dt){for(const q of this.p){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;q.vx*=Math.pow(q.drag,dt*60);q.r+=q.spin*dt}this.p=this.p.filter(q=>q.t<q.l);for(const r of this.rings)r.t+=dt;this.rings=this.rings.filter(r=>r.t<r.l);for(const t of this.txt){t.t+=dt;t.y+=t.vy*dt}this.txt=this.txt.filter(t=>t.t<t.l)}
 add(v){this.trauma=Math.min(1,this.trauma+v)}
 hold(t){this.stop=Math.max(this.stop,t)}
 off(){const s=this.trauma*this.trauma*14*this.k;return s?[(Math.random()-.5)*2*s,(Math.random()-.5)*2*s,(Math.random()-.5)*.02*this.trauma*this.k]:[0,0,0]}
 burst(x,y,o={}){const n=o.n||10,sp=o.speed||160,col=o.col||'#fff';for(let i=0;i<n;i++){const a=(o.angle??Math.random()*6.283)+(Math.random()-.5)*(o.spread??6.283),v=sp*(.3+Math.random()*.7);this.p.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g??0,drag:o.drag??.96,l:(o.life||.5)*(.6+Math.random()*.8),t:0,s:(o.size||5)*(.5+Math.random()),col:Array.isArray(col)?col[i%col.length]:col,glow:o.glow!==false,rect:!!o.rect,r:Math.random()*6,spin:o.rect?(Math.random()-.5)*14:0})}}
 ring(x,y,o={}){this.rings.push({x,y,t:0,l:o.life||.45,r0:o.r0||4,r1:o.r1||70,col:o.col||'#fff',w:o.w||4})}
 text(x,y,s,o={}){this.txt.push({x,y,s,t:0,l:o.life||.9,vy:o.vy??-50,col:o.col||'#fff',size:o.size||22,font:o.font||'sans-serif'})}
 fb(tier,x,y,col='#fff'){if(tier==='small'){this.add(.12);this.burst(x,y,{n:4,col,speed:90,life:.35})}else if(tier==='medium'){this.add(.4);this.hold(.05);this.burst(x,y,{n:12,col,speed:200});this.ring(x,y,{col,r1:50})}else{this.add(.85);this.hold(.11);this.zoom=.05;this.flash=.5;this.flashCol=col;this.burst(x,y,{n:34,col,speed:320,size:6});this.burst(x,y,{n:14,col:'#fff',speed:420,size:3});this.ring(x,y,{col,r1:130,w:6})}}
 begin(c,w,h){const[ox,oy,rot]=this.off(),z=1+this.zoom;c.save();c.translate(w/2+ox,h/2+oy);c.rotate(rot);c.scale(z,z);c.translate(-w/2,-h/2)}
 end(c){c.restore()}
 draw(c,s=1){c.save();c.globalCompositeOperation='lighter';for(const q of this.p){const k=1-q.t/q.l;if(q.rect){c.globalCompositeOperation='source-over';c.save();c.translate(q.x*s,q.y*s);c.rotate(q.r);c.globalAlpha=Math.min(1,k*2);c.fillStyle=q.col;c.fillRect(-q.s*s,-q.s*.5*s,q.s*2*s,q.s*s);c.restore();c.globalCompositeOperation='lighter'}else if(q.glow){c.globalAlpha=k;const d=q.s*s*(.6+k)*3;c.drawImage(sprite(q.col),q.x*s-d/2,q.y*s-d/2,d,d)}else{c.globalAlpha=k;c.fillStyle=q.col;c.beginPath();c.arc(q.x*s,q.y*s,q.s*s*k,0,6.3);c.fill()}}
  for(const r of this.rings){const k=r.t/r.l,e=ease.out(k);c.globalAlpha=1-k;c.strokeStyle=r.col;c.lineWidth=r.w*(1-k)*s;c.beginPath();c.arc(r.x*s,r.y*s,(r.r0+(r.r1-r.r0)*e)*s,0,6.3);c.stroke()}c.restore();
  for(const t of this.txt){const k=t.t/t.l,sc=k<.2?ease.back(k/.2):1;c.save();c.globalAlpha=Math.min(1,(1-k)*2);c.translate(t.x*s,t.y*s);c.scale(sc,sc);c.font='900 '+t.size*s+'px '+t.font;c.textAlign='center';c.lineWidth=5*s;c.strokeStyle='rgba(0,0,0,.45)';c.strokeText(t.s,0,0);c.fillStyle=t.col;c.fillText(t.s,0,0);c.restore()}
  if(this.flash>0){c.save();c.globalAlpha=this.flash*.35*this.k;c.fillStyle=this.flashCol;c.fillRect(-50,-50,9999,9999);c.restore()}}
}
// Cheap bloom: squash the frame small, square it so only bright parts survive, blur by scaling, add it back.
const bl={};
export function bloom(c,x,str=.4){const w=c.width,h=c.height;if(!bl.a||bl.w!==w){bl.w=w;bl.a=document.createElement('canvas');bl.b=document.createElement('canvas');bl.a.width=Math.max(8,w>>3);bl.a.height=Math.max(8,h>>3);bl.b.width=Math.max(4,w>>5);bl.b.height=Math.max(4,h>>5);bl.ax=bl.a.getContext('2d');bl.bx=bl.b.getContext('2d')}
 const a=bl.ax,b=bl.bx;a.globalCompositeOperation='source-over';a.clearRect(0,0,bl.a.width,bl.a.height);a.drawImage(c,0,0,bl.a.width,bl.a.height);a.globalCompositeOperation='multiply';a.drawImage(bl.a,0,0);a.drawImage(bl.a,0,0);
 b.clearRect(0,0,bl.b.width,bl.b.height);b.drawImage(bl.a,0,0,bl.b.width,bl.b.height);
 x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=str;x.drawImage(bl.a,0,0,w,h);x.globalAlpha=str*.8;x.drawImage(bl.b,0,0,w,h);x.restore()}
