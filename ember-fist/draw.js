// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
export const STAGES=[
 {sky:['#2a1b4d','#a34a6b','#ff9e5e'],sun:'#ffd9a0',sx:.68,sy:.48,mt:['#4a2d62','#2f1d48'],fl:['#6a4333','#2a1712'],kind:0},
 {sky:['#041219','#0d3a44','#1f7068'],sun:'#e9fff6',sx:.3,sy:.3,mt:['#0e3038','#082228'],fl:['#2f523f','#12241b'],kind:1},
 {sky:['#1a0505','#6b1410','#ff5a1f'],sun:'#ff9a4d',sx:.5,sy:.55,mt:['#2c0d09','#180504'],fl:['#4e2c2c','#1a0e0e'],kind:2}];
const em=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),v:.03+Math.random()*.06,s:Math.random()*2+.6,p:Math.random()*6}));
function ridge(c,w,gy,base,amp,seed,col){c.fillStyle=col;c.beginPath();c.moveTo(0,gy);for(let x=0;x<=w+8;x+=8){const u=x/w;c.lineTo(x,gy-base-Math.sin(u*5+seed)*amp-Math.sin(u*13+seed*2)*amp*.35)}c.lineTo(w,gy);c.fill()}
export function stage(c,w,h,gy,s,P,t){
 const g=c.createLinearGradient(0,0,0,gy);g.addColorStop(0,P.sky[0]);g.addColorStop(.6,P.sky[1]);g.addColorStop(1,P.sky[2]);c.fillStyle=g;c.fillRect(0,0,w,gy);
 const sx=w*P.sx,sy=gy*P.sy,sr=Math.min(w,gy)*.17,gl=c.createRadialGradient(sx,sy,sr*.4,sx,sy,sr*3);gl.addColorStop(0,P.sun+'88');gl.addColorStop(1,P.sun+'00');c.fillStyle=gl;c.fillRect(0,0,w,gy);
 c.fillStyle=P.sun;c.beginPath();c.arc(sx,sy,sr,0,6.3);c.fill();
 if(P.kind===1){c.fillStyle='#0d3a44';c.beginPath();c.arc(sx+sr*.35,sy-sr*.1,sr*.92,0,6.3);c.fill()}
 ridge(c,w,gy,gy*.22,gy*.07,1+P.kind,P.mt[0]);
 if(P.kind===2){const vx=w*.5;c.fillStyle=P.mt[1];c.beginPath();c.moveTo(vx-w*.42,gy);c.lineTo(vx-w*.07,gy*.5);c.lineTo(vx+w*.07,gy*.5);c.lineTo(vx+w*.42,gy);c.fill();c.fillStyle='#ff6a2a';c.beginPath();c.moveTo(vx-w*.07,gy*.5);c.lineTo(vx+w*.07,gy*.5);c.lineTo(vx+w*.03,gy*.5-8);c.lineTo(vx-w*.03,gy*.5-6);c.fill();c.strokeStyle='#ff6a2acc';c.lineWidth=2*s;c.beginPath();c.moveTo(vx-8*s,gy*.5);c.lineTo(vx-30*s,gy*.78);c.moveTo(vx+10*s,gy*.5);c.lineTo(vx+26*s,gy*.72);c.stroke()}
 ridge(c,w,gy,gy*.08,gy*.045,4+P.kind,P.mt[1]);
 if(P.kind===0){const cx=w*.3,u=s*1.1;c.fillStyle='#3a1c3c';c.fillRect(cx-70*u,gy-190*u,16*u,190*u);c.fillRect(cx+54*u,gy-190*u,16*u,190*u);c.fillRect(cx-96*u,gy-198*u,192*u,14*u);c.fillRect(cx-76*u,gy-160*u,152*u,9*u);
  for(const lx of[w*.12,w*.9]){c.strokeStyle='#ffffff55';c.beginPath();c.moveTo(lx,0);c.lineTo(lx,gy*.28);c.stroke();const lg=c.createRadialGradient(lx,gy*.32,0,lx,gy*.32,60*s);lg.addColorStop(0,'#ffb35acc');lg.addColorStop(1,'#ffb35a00');c.fillStyle=lg;c.fillRect(lx-60*s,gy*.32-60*s,120*s,120*s);c.fillStyle='#ff6a3a';c.beginPath();c.roundRect(lx-9*s,gy*.28,18*s,26*s,5*s);c.fill()}}
 if(P.kind===1)for(let i=0;i<9;i++){const bx=w*(i/8)+Math.sin(i*7)*14,sw=Math.sin(t*.8+i)*4*s,bw=(i%2?11:16)*s;c.fillStyle=i%2?'#123a2e':'#0b2a22';c.fillRect(bx+sw*.2-bw/2,0,bw,gy);c.fillStyle='#ffffff14';c.fillRect(bx+sw*.2-bw/2,0,bw*.3,gy);c.fillStyle='#04120e';for(let y=gy*.12;y<gy;y+=gy*.17)c.fillRect(bx+sw*.2-bw/2-1,y,bw+2,3*s)}
 const fg=c.createLinearGradient(0,gy,0,h);fg.addColorStop(0,P.fl[0]);fg.addColorStop(1,P.fl[1]);c.fillStyle=fg;c.fillRect(0,gy,w,h-gy);
 c.strokeStyle='#00000055';c.lineWidth=2;for(let i=-12;i<=12;i++){c.beginPath();c.moveTo(w/2+i*w*.05,gy);c.lineTo(w/2+i*w*.22,h);c.stroke()}
 c.strokeStyle='#ffffff22';c.lineWidth=3;c.beginPath();c.moveTo(0,gy+1);c.lineTo(w,gy+1);c.stroke();
 for(const e of em){const x=((e.x+Math.sin(t*.5+e.p)*.02)%1)*w,y=((e.y-t*e.v)%1+1)%1*gy;c.fillStyle=P.kind===1?'rgba(190,255,225,.45)':'rgba(255,170,90,.75)';c.beginPath();c.arc(x,y,e.s*s*.8,0,6.3);c.fill()}
}
const lim=(x,y,a1,l1,a2,l2)=>{const x1=x+Math.sin(a1)*l1,y1=y+Math.cos(a1)*l1,a=a1+a2;return[x1,y1,x1+Math.sin(a)*l2,y1+Math.cos(a)*l2]};
function pose(f,t){let lean=0,A=[.9,1.2,.5,1.5],L=[.35,-.35,-.35,.3];const e=f.ext||0;
 if(f.st==='walk'){const w=f.wp;L=[Math.sin(w)*.6+.2,-Math.max(0,Math.cos(w))*.6,-Math.sin(w)*.6+.2,-Math.max(0,-Math.cos(w))*.6];A=[.8,1.3,.5,1.5]}
 if(f.st==='punch'){A=[.9+e*(e<0?.8:.65),1.2-e*1.2,.6,1.4];lean=e*.12}
 if(f.st==='kick'){L=[.35+e*(e<0?1:1.2),-.35+e*(e<0?1.5:.35),-.35,.3];lean=-e*.18;A=[.5,1.6,.2,1.6]}
 if(f.st==='special'){A=[1.2+e*.35,.1,1.1+e*.35,.1];lean=.12*e}
 if(f.st==='block'){A=[.55,2.3,.7,2.2];L=[.55,-.75,-.4,.3];lean=.05}
 if(f.st==='hit'){lean=-.35;A=[-.2,.5,-.5,.7]}
 if(f.y>2&&f.st!=='kick'&&f.st!=='punch'){L=[.9,-1.2,.2,-1.0];A=[1.2,.5,.3,1.5]}
 if(f.st==='ko'){A=[-.6,.2,-.9,.2];L=[.2,0,-.1,0]}
 if(f.st==='win'){A=[2.6,.3,2.9,.3];L=[.2,-.2,-.2,.2]}
 return{lean,A,L}}
export function fighter(c,f,s,gy,t){const K=f.look,P=pose(f,t);
 c.save();c.translate(f.x*s,gy);c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,2,(24-Math.min(10,f.y/10))*s,5*s,0,0,6.3);c.fill();
 c.translate(0,-f.y*s);c.scale(f.face*s,s);
 if(f.st==='ko'){const k=Math.min(1,f.t/.4);c.rotate(-1.5*k);c.translate(0,-4*k)}
 const lg=[lim(0,0,P.L[0],24,P.L[1],24),lim(0,0,P.L[2],24,P.L[3],24)];const fy=Math.max(lg[0][3],lg[1][3]);
 const hx=0,hy=-fy-(f.st==='block'?0:0);c.translate(hx,hy);
 c.lineCap='round';c.lineJoin='round';
 const leg=(a,col)=>{const[x1,y1,x2,y2]=lim(0,0,a[0],24,a[1],24);c.strokeStyle=col;c.lineWidth=11;c.beginPath();c.moveTo(0,0);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.strokeStyle='#14101a';c.lineWidth=7;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2+7,y2+1);c.stroke()};
 const arm=(sh,el,col)=>{const[x1,y1,x2,y2]=lim(0,-30,sh,17,el,16);c.strokeStyle=col;c.lineWidth=9;c.beginPath();c.moveTo(0,-30);c.lineTo(x1,y1);c.stroke();c.strokeStyle=K.skin;c.lineWidth=7;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.fillStyle=K.skin;c.beginPath();c.arc(x2,y2,5,0,6.3);c.fill()};
 leg([P.L[2],P.L[3]],K.pants2);
 c.save();c.rotate(P.lean);
 arm(P.A[2],P.A[3],K.gi2);
 c.strokeStyle=K.gi;c.lineWidth=19;c.beginPath();c.moveTo(0,-3);c.lineTo(0,-31);c.stroke();c.strokeStyle=K.belt;c.lineWidth=20;c.beginPath();c.moveTo(0,-4);c.lineTo(0,-9);c.stroke();
 c.strokeStyle=K.gi2;c.lineWidth=4;c.beginPath();c.moveTo(-4,-34);c.lineTo(5,-12);c.stroke();
 const hb=Math.sin(t*4+f.seed)*1.2,hxx=f.st==='hit'?-3:2;
 c.fillStyle=K.skin;c.beginPath();c.arc(hxx,-46+hb,11,0,6.3);c.fill();
 c.fillStyle=K.hair;c.beginPath();if(K.hs===0){c.moveTo(hxx-12,-46+hb);c.lineTo(hxx-9,-63+hb);c.lineTo(hxx-3,-55+hb);c.lineTo(hxx+1,-68+hb);c.lineTo(hxx+6,-55+hb);c.lineTo(hxx+12,-60+hb);c.lineTo(hxx+11,-46+hb);c.arc(hxx,-46+hb,11.5,0,Math.PI,true)}else if(K.hs===1){c.arc(hxx,-48+hb,11.5,Math.PI,0);c.arc(hxx-8,-62+hb,6,0,6.3);c.moveTo(hxx-11,-48+hb);c.quadraticCurveTo(hxx-20,-30,hxx-14,-18+hb)}else{c.arc(hxx,-48+hb,12,Math.PI,0);c.lineTo(hxx+14,-38+hb);c.lineTo(hxx+8,-52+hb);c.lineTo(hxx-12,-52+hb)}c.fill();
 c.fillStyle=K.scarf;c.fillRect(hxx-11.5,-50+hb,23,4.5);
 c.strokeStyle=K.scarf;c.lineWidth=4;c.beginPath();const sp=Math.abs(f.vx||0)/60;c.moveTo(hxx-11,-48+hb);for(let i=1;i<=4;i++)c.lineTo(hxx-11-i*(6+sp*3),-48+hb+Math.sin(t*10+i*1.3)*(2+i*.6)+i*1.5);c.stroke();
 c.fillStyle='#14101a';c.fillRect(hxx+3,-47+hb,5,2.4);
 c.restore();
 leg([P.L[0],P.L[1]],K.pants);
 c.save();c.rotate(P.lean);arm(P.A[0],P.A[1],K.gi);c.restore();
 c.restore()}
