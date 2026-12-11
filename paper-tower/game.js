// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,tone,store,loop} from '../shared/kit.js';
import {stage,THREE} from '../shared/gl.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {ease} from '../shared/juice.js';
const G=stage($('#c'),{bloom:.3,thr:.9,rad:.55,exposure:.95}),{scene,cam,r}=G;
const BH=.5,W0=3,PAL=[[0,"#3b2a8c","#ff7a59"],[18,"#1a1f6b",'#8a5bff'],[40,'#04061a','#3fd0ff']];
const col=new THREE.Color();let st='title',S=[],cut=[],pt=[],rings=[],cur=null,score=0,combo=0,best=store.get('pt-best'),camY=0,time=0,shk=0,sh=0,ax=0;
// lights
scene.add(new THREE.HemisphereLight(0xcfe4ff,0x4a3a80,.55));
const sun=new THREE.DirectionalLight(0xfff0d8,1.05);sun.position.set(6,14,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:8,bottom:-8,near:1,far:40});sun.shadow.bias=-.0004;sun.shadow.radius=4;scene.add(sun);scene.add(sun.target);
const rim=new THREE.DirectionalLight(0x7aa8ff,1.4);rim.position.set(-6,4,-6);scene.add(rim);
// ground disc far below + stars
const grd=new THREE.Mesh(new THREE.CircleGeometry(60,48),new THREE.MeshStandardMaterial({color:0x1a1038,roughness:.9}));grd.rotation.x=-Math.PI/2;grd.position.y=-.26;grd.receiveShadow=true;scene.add(grd);
const sp=new Float32Array(900);for(let i=0;i<300;i++){const a=Math.random()*6.28,b=Math.random()*1.2+.1,d=50;sp[i*3]=Math.cos(a)*Math.cos(b)*d;sp[i*3+1]=Math.sin(b)*d;sp[i*3+2]=Math.sin(a)*Math.cos(b)*d}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.25,transparent:true,opacity:0,depthWrite:false,fog:false}));scene.add(stars);
scene.fog=new THREE.Fog(0x3b2a8c,24,60);scene.background=new THREE.Color(0x3b2a8c);
const geoCache={};const box=(w,d)=>new RoundedBoxGeometry(w,BH,d,3,.07);
const mat=i=>{const h=((i*11)+330)%360/360;return new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(h,.72,.58),roughness:.32,metalness:.05,emissive:new THREE.Color().setHSL(h,.8,.2),emissiveIntensity:.1})};
function mk(x,y,z,w,d,i){const m=new THREE.Mesh(box(w,d),mat(i));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m);return m}
function reset(){for(const o of[...S.map(s=>s.m),...cut.map(c=>c.m),...pt.map(p=>p.m),...rings.map(q=>q.m)])scene.remove(o);S=[];cut=[];pt=[];rings=[];score=0;combo=0;camY=0;
 S.push({m:mk(0,0,0,W0,W0,0),x:0,z:0,w:W0,d:W0,t:9});spawn();$('#sc').textContent=''}
function spawn(){const p=S[S.length-1],i=S.length,axis=i%2?'x':'z';cur={axis,w:p.w,d:p.d,dir:1,pos:-4.2,sp:2.6+Math.min(score,40)*.09,m:mk(axis==='x'?-4.2:p.x,i*BH,axis==='z'?-4.2:p.z,p.w,p.d,i),i};cur.m.scale.setScalar(.01);cur.born=0}
function boom(x,y,z,n,c,sp=3){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.09),new THREE.MeshBasicMaterial({color:c,transparent:true}));m.position.set(x,y,z);scene.add(m);const a=Math.random()*6.28,u=Math.random();pt.push({m,vx:Math.cos(a)*sp*u,vy:2+Math.random()*sp,vz:Math.sin(a)*sp*u,l:.9+Math.random()*.5,t:0})}}
function ring(x,y,z,w,d,c){const m=new THREE.Mesh(new RoundedBoxGeometry(w,.04,d,2,.02),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(x,y+BH/2,z);scene.add(m);rings.push({m,t:0,w,d})}
function drop(){if(st!=='play'||!cur)return;const p=S[S.length-1],i=S.length,a=cur.axis,c=a==='x'?cur.m.position.x:cur.m.position.z,pc=a==='x'?p.x:p.z,dl=c-pc,size=a==='x'?p.w:p.d,y=i*BH;
 const hc=new THREE.Color().setHSL(((i*11)+330)%360/360,.8,.6);
 if(Math.abs(dl)>=size){// miss
  cut.push({m:cur.m,vx:a==='x'?dl*.6:0,vz:a==='z'?dl*.6:0,vy:0,rx:(Math.random()-.5)*3,rz:(Math.random()-.5)*3});cur=null;st='dead';sh=0;shk=.5;tone(110,.5,'sawtooth',.08,.4);setTimeout(over,1100);return}
 const per=Math.abs(dl)<.09;let nx=p.x,nz=p.z,w=p.w,d=p.d;
 if(per){combo++;if(a==='x')nx=p.x;else nz=p.z;cur.m.position[a]=a==='x'?p.x:p.z;if(combo>=4){if(a==='x')w=Math.min(W0,w+.15);else d=Math.min(W0,d+.15)}
  ring(nx,y,nz,w,d,hc);boom(nx,y+BH/2,nz,18,hc,3);shk=.18;tone(520+Math.min(combo,12)*55,.28,'triangle',.09);tone(1040+Math.min(combo,12)*110,.2,'sine',.04);$('#nice').textContent=combo>2?'Flawless x'+combo:'Perfect';$('#nice').className='';void $('#nice').offsetWidth;$('#nice').className='on'}
 else{combo=0;const ov=size-Math.abs(dl),ctr=pc+dl/2,edge=pc+Math.sign(dl)*(size/2+Math.abs(dl)/2)+0;
  if(a==='x'){nx=ctr;w=ov}else{nz=ctr;d=ov}tone(300,.12,'triangle',.08);
  const cs=Math.abs(dl),fm=mk(a==='x'?cur.m.position.x+Math.sign(dl)*(ov/2+cs/2):p.x,y,a==='z'?cur.m.position.z+Math.sign(dl)*(ov/2+cs/2):p.z,a==='x'?cs:p.d<d?d:cur.d,a==='z'?cs:cur.w,i);fm.geometry.dispose();fm.geometry=box(a==='x'?cs:cur.w,a==='z'?cs:cur.d);fm.position.set(a==='x'?(nx+Math.sign(dl)*(ov/2+cs/2)):nx,y,a==='z'?(nz+Math.sign(dl)*(ov/2+cs/2)):nz);
  cut.push({m:fm,vx:a==='x'?Math.sign(dl)*.8:0,vz:a==='z'?Math.sign(dl)*.8:0,vy:0,rx:a==='z'?Math.sign(dl)*1.5:0,rz:a==='x'?-Math.sign(dl)*1.5:0});shk=.07;boom(nx,y+BH/2,nz,6,hc,1.4)}
 const nm=mk(nx,y,nz,w,d,i);scene.remove(cur.m);S.push({m:nm,x:nx,z:nz,w,d,t:0});score++;$('#sc').textContent=score;const e=$('#sc');e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');cur=null;spawn()}
function over(){st='over';const nb=score>best;if(nb){best=score;store.set('pt-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best tower.':'Best: '+best;$('#over').classList.remove('hide')}
const skyAt=v=>{let a=PAL[0],b=PAL[0];for(let i=0;i<PAL.length-1;i++)if(v>=PAL[i][0]){a=PAL[i];b=PAL[i+1]}const k=Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0]||1)));return new THREE.Color(a[1]).lerp(new THREE.Color(b[1]),k)};
G.onresize=(w,h)=>{G.asp=h/w};
loop(rdt=>{time+=rdt;
 if(cur){cur.born=Math.min(1,cur.born+rdt*5);cur.m.scale.setScalar(.01+.99*ease.back(cur.born));if(st==='play'){cur.pos+=cur.dir*cur.sp*rdt;if(cur.pos>4.2)cur.dir=-1;if(cur.pos<-4.2)cur.dir=1;cur.m.position[cur.axis]=cur.pos}}
 for(const s of S)if(s.t<1){s.t=Math.min(1,s.t+rdt*3);const k=s.t<1?1+.12*Math.sin(s.t*Math.PI)*(1-s.t):1;s.m.scale.set(1,k<1?k:1/k,1)}
 cut.forEach(c=>{c.vy-=14*rdt;c.m.position.x+=c.vx*rdt;c.m.position.z+=c.vz*rdt;c.m.position.y+=c.vy*rdt;c.m.rotation.x+=c.rx*rdt;c.m.rotation.z+=c.rz*rdt;c.m.material.opacity=1});cut=cut.filter(c=>{if(c.m.position.y<camY-14){scene.remove(c.m);return false}return true});
 pt=pt.filter(p=>{p.t+=rdt;p.vy-=9*rdt;p.m.position.x+=p.vx*rdt;p.m.position.y+=p.vy*rdt;p.m.position.z+=p.vz*rdt;p.m.material.opacity=Math.max(0,1-p.t/p.l);p.m.rotation.x+=4*rdt;if(p.t>p.l){scene.remove(p.m);return false}return true});
 rings=rings.filter(q=>{q.t+=rdt;const k=q.t/.5;q.m.scale.set(1+k*.18,1,1+k*.18);q.m.material.opacity=.55*(1-k);if(k>=1){scene.remove(q.m);return false}return true});
 const top=S.length*BH;camY+=(Math.max(0,top-3.6)-camY)*Math.min(1,rdt*3.5);sh+=(score-sh)*Math.min(1,rdt*1.2);
 const asp=innerWidth/innerHeight,dist=asp<1?26:15;shk=Math.max(0,shk-rdt*1.2);const sx=(Math.random()-.5)*shk,sy=(Math.random()-.5)*shk;
 const ang=.55+Math.sin(time*.15)*.04;cam.position.set(dist*.62+sx,camY+3+dist*.42+sy,dist*.62);cam.lookAt(0,camY+1.4,0);
 sun.position.set(6,camY+14,5);sun.target.position.set(0,camY,0);
 const sk=skyAt(sh);scene.background.copy(sk);scene.fog.color.copy(sk);stars.material.opacity=Math.max(0,Math.min(1,(sh-10)/18));stars.position.copy(cam.position);grd.material.color.copy(sk).multiplyScalar(.6);
 G.render()});
function start(){reset();st='play';$('#sc').textContent=0;$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;drop()});
addEventListener('keydown',e=>{if(e.code==='Space'){st==='play'?drop():st==='title'&&start()}});
reset();window.__g={get gap(){return cur?(cur.axis==='x'?cur.m.position.x-S[S.length-1].x:cur.m.position.z-S[S.length-1].z):999},get st(){return st},get score(){return score},drop,start};
