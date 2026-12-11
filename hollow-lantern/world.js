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
