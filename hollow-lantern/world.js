// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
export const T=32,MW=48,MH=44,CS=1.5;
export const SOLID=new Set([1,2,3,6,7,8,10,11,12]);
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const hash=(x,y,k=0)=>{let h=Math.imul(x*374761393+y*668265263+k*2147483647,1274126177);h^=h>>>13;h=Math.imul(h,1274126177);return((h^h>>>16)>>>0)/4294967296};
export function build(){const r=mul(7),m=Array.from({length:MH},()=>Array(MW).fill(0));
 const rect=(x,y,w,h,t)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(m[j]&&m[j][i]!==undefined)m[j][i]=t};
 const hl=(x0,x1,y,t,th=1)=>{for(let i=x0;i<=x1;i++)for(let k=0;k<th;k++)m[y+k-(th>>1)][i]=t},vl=(x,y0,y1,t,th=1)=>{for(let j=y0;j<=y1;j++)for(let k=0;k<th;k++)m[j][x+k-(th>>1)]=t};
 for(let y=16;y<MH-2;y++)for(let x=2;x<18;x++)if(r()<.62)m[y][x]=1;
 for(let y=14;y<MH-2;y++)for(let x=30;x<MW-2;x++)if(r()<.22)m[y][x]=1;
 for(let y=17;y<MH-2;y++)for(let x=19;x<30;x++)if(r()<.07)m[y][x]=1;
 rect(10,6,28,11,2);rect(22,9,5,4,0);
 rect(18,0,13,6,3);rect(19,1,11,4,5);m[5][24]=7;
 vl(24,6,8,9);vl(24,13,16,9);vl(24,17,31,4,3);
 rect(18,32,13,9,4);rect(18,36,3,3,12);rect(28,36,3,3,12);rect(26,33,2,2,12);
 hl(11,24,33,4,3);vl(12,26,33,4,3);rect(5,21,8,7,0);
 hl(24,37,33,4,3);vl(37,29,33,4,3);
 rect(31,19,14,12,3);rect(32,20,12,10,5);m[30][37]=4;
 for(const[p,q]of[[34,22],[34,26],[36,26],[40,26],[38,22]])m[q][p]=11;
 rect(40,20,4,3,5);rect(39,19,6,1,3);rect(39,20,1,4,3);rect(44,20,1,4,3);hl(39,44,23,3);m[23][41]=6;m[21][41]=10;m[24][41]=5;
 m[24][8]=10;m[10][24]=10;
 rect(2,0,MW-4,2,1);for(let y=0;y<MH;y++){m[y][0]=m[y][1]=m[y][MW-1]=m[y][MW-2]=1}rect(0,MH-2,MW,2,1);rect(18,0,13,6,3);rect(19,1,11,4,5);m[5][24]=7;
 for(let i=0;i<22;i++){const x=19+r()*12|0,y=20+r()*18|0;if(m[y][x]===0)m[y][x]=8}
 for(let i=0;i<8;i++){const x=3+r()*14|0,y=17+r()*20|0;if(m[y][x]===1&&r()<.5)m[y][x]=8}
 return m}
export function tile(c,id,x,y,m){const X=x*T,Y=y*T,h=hash(x,y),h2=hash(x,y,3);c.save();c.translate(X,Y);
 const grass=()=>{c.fillStyle=h<.5?'#62b457':'#5aab50';c.fillRect(0,0,T,T);c.fillStyle='rgba(255,255,255,.05)';if(h2<.3)c.fillRect(0,0,T,T);c.strokeStyle='#4a9944';c.lineWidth=1.4;c.lineCap='round';for(let i=0;i<4;i++){const gx=hash(x,y,i+9)*28+2,gy=hash(x,y,i+20)*26+5;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx-1.5,gy-4);c.moveTo(gx,gy);c.lineTo(gx+1.5,gy-4);c.stroke()}
  if(h2>.88){const fx=hash(x,y,5)*22+5,fy=hash(x,y,6)*22+5;c.fillStyle=['#ffe14d','#ff8fb8','#fff'][h*3|0];for(let k=0;k<5;k++){c.beginPath();c.arc(fx+Math.cos(k*1.26)*2.2,fy+Math.sin(k*1.26)*2.2,1.7,0,6.3);c.fill()}c.fillStyle='#e8a22a';c.beginPath();c.arc(fx,fy,1.3,0,6.3);c.fill()}};
 if(id===0||id===1||id===8)grass();
 if(id===4){c.fillStyle='#d9b57a';c.fillRect(0,0,T,T);c.fillStyle='#c79f62';for(let i=0;i<5;i++){c.beginPath();c.ellipse(hash(x,y,i)*28+2,hash(x,y,i+7)*28+2,2.5+h*2,1.8,0,0,6.3);c.fill()}c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,0,T,3)}
 if(id===2||id===9){const g=c.createLinearGradient(0,0,0,T);g.addColorStop(0,'#2f7fc4');g.addColorStop(1,'#256aa8');c.fillStyle=g;c.fillRect(0,0,T,T);c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1.5;c.beginPath();const wy=8+h*16;c.moveTo(4,wy);c.quadraticCurveTo(10,wy-4,16,wy);c.quadraticCurveTo(22,wy+4,28,wy);c.stroke();
  if(id===2&&m[y+1]&&m[y+1][x]!==2&&m[y+1][x]!==9){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,T-4,T,4)}}
 if(id===9){c.fillStyle='#a8743c';c.fillRect(3,0,T-6,T);c.strokeStyle='#6d4521';c.lineWidth=1.5;for(let j=0;j<4;j++){c.beginPath();c.moveTo(3,j*8+4);c.lineTo(T-3,j*8+4);c.stroke()}c.fillStyle='#6d4521';c.fillRect(2,0,3,T);c.fillRect(T-5,0,3,T)}
 if(id===5||id===6||id===7||id===10||id===11){c.fillStyle=(x+y)%2?'#8c8fa1':'#9a9db0';c.fillRect(0,0,T,T);c.strokeStyle='#6f7285';c.lineWidth=1;c.strokeRect(.5,.5,T-1,T-1);if(h<.2){c.strokeStyle='#6f728588';c.beginPath();c.moveTo(6,4);c.lineTo(14,16);c.lineTo(10,28);c.stroke()}}
 if(id===3){c.fillStyle='#5b5e73';c.fillRect(0,0,T,T);c.fillStyle='#74778f';c.fillRect(0,0,T,T-6);c.strokeStyle='#4a4d60';c.lineWidth=1.5;for(let j=0;j<2;j++){c.strokeRect(1,j*13+1,T/2,12);c.strokeRect(T/2+1,j*13+1,T/2-2,12)}c.fillStyle='rgba(255,255,255,.15)';c.fillRect(0,0,T,3)}
 if(id===11){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(17,26,12,5,0,0,6.3);c.fill();c.fillStyle='#c9ccdb';c.fillRect(8,6,16,20);c.fillStyle='#e5e7f2';c.fillRect(8,6,6,20);c.fillStyle='#aeb1c4';c.fillRect(5,3,22,5);c.fillRect(5,24,22,5)}
 if(id===10){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(16,26,13,5,0,0,6.3);c.fill();c.fillStyle='#b9bccb';c.fillRect(6,12,20,14);c.fillStyle='#d6d9e6';c.fillRect(4,8,24,6);c.fillStyle='#fff3';c.fillRect(6,8,6,3)}
 if(id===6){c.fillStyle='#7a4a24';c.fillRect(0,0,T,T);c.strokeStyle='#4b2c12';c.lineWidth=2;for(let j=1;j<4;j++){c.beginPath();c.moveTo(j*8,0);c.lineTo(j*8,T);c.stroke()}c.fillStyle='#ffcf4a';c.beginPath();c.roundRect(11,13,10,9,2);c.fill();c.strokeStyle='#ffcf4a';c.lineWidth=2.5;c.beginPath();c.arc(16,13,4,Math.PI,0);c.stroke();c.fillStyle='#5a3a10';c.fillRect(15,16,2,4)}
 if(id===7){c.fillStyle='#2b2d45';c.fillRect(0,0,T,T);c.strokeStyle='#8b6bff';c.lineWidth=2;c.strokeRect(2,2,T-4,T-4);c.fillStyle='#8b6bff';c.beginPath();c.moveTo(16,6);c.lineTo(23,16);c.lineTo(16,26);c.lineTo(9,16);c.fill();c.fillStyle='#2b2d45';c.beginPath();c.arc(16,16,4,0,6.3);c.fill()}
 if(id===12){c.fillStyle='#b04a3a';c.fillRect(0,0,T,T);c.fillStyle='#8f382b';for(let j=0;j<4;j++)c.fillRect(0,j*8+5,T,2);c.fillStyle='#d9695a';c.fillRect(0,0,T,3);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,T-4,T,4)}
 if(id===8){c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(16,26,12,4,0,0,6.3);c.fill();c.fillStyle='#2f8f45';c.beginPath();c.arc(16,17,11,0,6.3);c.fill();c.fillStyle='#43b45c';c.beginPath();c.arc(13,14,7,0,6.3);c.fill();c.fillStyle='#e8445a';for(const[a,b]of[[19,15],[12,20],[21,21]]){c.beginPath();c.arc(a,b,2,0,6.3);c.fill()}}
 c.restore()}
export function tree(c,x,y){const X=x*T,Y=y*T,h=hash(x,y,11);c.save();c.translate(X,Y);c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(16,28,13,5,0,0,6.3);c.fill();c.fillStyle='#6b4423';c.fillRect(13,16,6,13);c.fillStyle='#8a5a30';c.fillRect(13,16,2.5,13);
 const g=['#2f8a44','#2a7c3d','#35964c'];c.fillStyle=g[1];c.beginPath();c.arc(16,12,14,0,6.3);c.fill();c.fillStyle=g[0];c.beginPath();c.arc(12,8,10,0,6.3);c.fill();c.fillStyle=g[2];c.beginPath();c.arc(20,7,8,0,6.3);c.fill();c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.arc(10,5,5,0,6.3);c.fill();if(h>.7){c.fillStyle='#ff6b6b';c.beginPath();c.arc(20,14,2,0,6.3);c.fill()}c.restore()}
