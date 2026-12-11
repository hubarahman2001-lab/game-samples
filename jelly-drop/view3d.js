// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// 3D glossy jellies in a glass box. three.js and its RoomEnvironment lighting are MIT.
import {stage,THREE} from '../shared/gl.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export function create(canvas,COL){
 const G=stage(canvas,{bloom:.18,thr:.9,rad:.5,exposure:.8}),{scene,cam,r}=G;
 cam.position.set(0,0,16);
 const pm=new THREE.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
 const bc=document.createElement('canvas');bc.width=4;bc.height=256;{const g=bc.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#cfe3ff');gr.addColorStop(.6,'#e9d7ff');gr.addColorStop(1,'#ffd7ec');g.fillStyle=gr;g.fillRect(0,0,4,256)}
 const bt=new THREE.CanvasTexture(bc);bt.colorSpace=THREE.SRGBColorSpace;scene.background=bt;
 const key=new THREE.DirectionalLight(0xffffff,1.3);key.position.set(-4,8,10);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-8,right:8,top:12,bottom:-12,near:1,far:40});key.shadow.bias=-.0006;key.shadow.radius=5;scene.add(key);
 scene.add(new THREE.HemisphereLight(0xffffff,0xffc8e8,.3));
 const K=()=>2*Math.tan(cam.fov*Math.PI/360)*16/innerHeight;
 // glass box (rebuilt on resize)
 const boxG=new THREE.Group();scene.add(boxG);
 const glass=new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.1,roughness:.05,metalness:0,clearcoat:1,envMapIntensity:1.6,depthWrite:false});
 const back=new THREE.MeshStandardMaterial({color:0xd8ccff,transparent:true,opacity:.1,roughness:.9});
 let bk='';const line=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xff6fa5,transparent:true,opacity:.6}));scene.add(line);
 function build(g,k){const key2=[g.L,g.R,g.top,g.bot,k].join();if(key2===bk)return;bk=key2;boxG.clear();const w=(g.R-g.L)*k,h=(g.bot-g.top)*k,cx=((g.L+g.R)/2-innerWidth/2)*k,cy=-((g.top+g.bot)/2-innerHeight/2)*k,d=3;
  const pl=new THREE.Mesh(new RoundedBoxGeometry(w+.5,h+.5,.3,4,.25),back);pl.position.set(cx,cy,-d/2);pl.receiveShadow=true;boxG.add(pl);
  const fl=new THREE.Mesh(new RoundedBoxGeometry(w+.5,.5,d,3,.2),glass);fl.position.set(cx,cy-h/2-.05,0);boxG.add(fl);
  for(const sx of[-1,1]){const wl=new THREE.Mesh(new RoundedBoxGeometry(.3,h+.5,d,3,.12),glass);wl.position.set(cx+sx*(w/2+.1),cy,0);boxG.add(wl)}
  line.scale.set(w,.06,1);line.position.set(cx,-(g.line-innerHeight/2)*k,-.2)}
 // faces
 const face=(m)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#2b2a6b';x.strokeStyle='#2b2a6b';x.lineCap='round';x.lineWidth=7;
  if(m===2){x.beginPath();x.ellipse(40,56,8,11,0,0,6.3);x.ellipse(88,56,8,11,0,0,6.3);x.fill();x.beginPath();x.arc(64,88,9,0,6.3);x.stroke()}
  else{if(m===1){x.fillRect(31,57,18,6);x.fillRect(79,57,18,6)}else{x.beginPath();x.ellipse(40,58,8,9,0,0,6.3);x.ellipse(88,58,8,9,0,0,6.3);x.fill()}x.beginPath();x.arc(64,74,18,.15,Math.PI-.15);x.stroke()}
  x.fillStyle='rgba(255,120,150,.5)';x.beginPath();x.arc(26,82,9,0,6.3);x.arc(102,82,9,0,6.3);x.fill();
  x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(36,54,3,0,6.3);x.arc(84,54,3,0,6.3);x.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
 const FT=[face(0),face(1),face(2)],sg=new THREE.SphereGeometry(1,40,28),pg=new THREE.PlaneGeometry(1.5,1.5);
 const mats=COL.map(c=>new THREE.MeshPhysicalMaterial({color:c[1],roughness:.1,clearcoat:1,clearcoatRoughness:.05,transmission:0,envMapIntensity:.7,emissive:new THREE.Color(c[1]),emissiveIntensity:.3,transparent:true,opacity:.86}));
 const fm=FT.map(t=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));
 const pool=new Map(),V={G};
 function mk(l){const g=new THREE.Group(),b=new THREE.Mesh(sg,mats[l]);b.castShadow=true;const core=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({color:COL[l][1],transparent:true,opacity:.55}));core.scale.setScalar(.62);core.position.set(.08,-.1,-.05);g.add(core);const f=new THREE.Mesh(pg,fm[0]);f.position.z=1.03;f.scale.setScalar(.8);g.add(b,f);scene.add(g);return{g,b,f}}
 // candy backdrop: donuts, stars, lollipops, swirls floating behind the glass
 const star=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*6.283-1.57,rr=i%2?.42:1;star[i?'lineTo':'moveTo'](Math.cos(a)*rr,Math.sin(a)*rr)}star.closePath();
 const candyG=[new THREE.TorusGeometry(1,.42,14,28),new THREE.ExtrudeGeometry(star,{depth:.4,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:3}).center(),new THREE.CapsuleGeometry(.5,1.3,6,14),new THREE.IcosahedronGeometry(.8,1)];
 const cc=[0xff9ec4,0xffd36b,0x9fd8ff,0xbfa6ff,0x8fe8c8,0xff9a8a],candy=Array.from({length:22},(_,i)=>{const m=new THREE.Mesh(candyG[i%4],new THREE.MeshPhysicalMaterial({color:cc[i%6],roughness:.3,clearcoat:1,envMapIntensity:.35,emissive:cc[i%6],emissiveIntensity:.45}));m.userData={x:(Math.random()-.5)*16,y:(Math.random()-.5)*30,z:-7-Math.random()*5,s:.28+Math.random()*.5,v:.15+Math.random()*.3,r:[Math.random()*2,Math.random()*2,Math.random()*2],p:Math.random()*6};scene.add(m);return m});
 // drifting bubbles
 const bubs=Array.from({length:10},()=>{const m=new THREE.Mesh(sg,new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.22,roughness:.02,clearcoat:1,depthWrite:false}));m.userData={x:(Math.random()-.5)*14,y:(Math.random()-.5)*26,s:.25+Math.random()*.7,v:.25+Math.random()*.5,p:Math.random()*6};m.position.z=-5;scene.add(m);return m});
 V.frame=(T,rdt,B,rad,g,ghost,off,warn)=>{const k=K(),w=innerWidth,h=innerHeight;build(g,k);
  line.material.opacity=warn>0?.5+.5*Math.sin(performance.now()/110):.45;line.material.color.set(warn>0?0xff3c6e:0xff6fa5);
  const seen=new Set();
  const put=(id,b,gh)=>{seen.add(id);let o=pool.get(id);if(!o){o={...mk(b.l),l:b.l};pool.set(id,o)}if(o.l!==b.l){o.b.material=mats[b.l];o.l=b.l}
   const rr=rad(b.l)*k,sq=gh?0:b.sq||0;o.g.position.set((b.x-w/2)*k,-(b.y-h/2)*k-rr*sq*.5,0);o.g.scale.set(rr*(1+sq),rr*(1-sq),rr);o.f.scale.set(.8/(1+sq),.8/(1-sq),1);
   const su=Math.abs(sq)>.12,bl=(T*.9+b.l*1.3)%4>3.85;o.f.material=fm[su?2:bl?1:0];o.b.material.opacity=1;o.b.visible=true;o.f.visible=true;if(gh){o.g.visible=true}};
  B.forEach((b,i)=>put(b,b));
  if(ghost)put('ghost',ghost,1);
  for(const [id,o] of pool)if(!seen.has(id)){scene.remove(o.g);pool.delete(id)}
  candy.forEach(m=>{const u=m.userData;u.y+=u.v*rdt;if(u.y>17)u.y=-17;m.position.set(u.x+Math.sin(T*.5+u.p)*.5,u.y,u.z);m.scale.setScalar(u.s);m.rotation.set(T*u.r[0]*.4,T*u.r[1]*.4,T*u.r[2]*.3)});
  bubs.forEach(m=>{const u=m.userData;u.y+=u.v*rdt;if(u.y>14)u.y=-14;m.position.set(u.x+Math.sin(T*.7+u.p)*.4,u.y,-5);m.scale.setScalar(u.s)});
  cam.position.x=off[0]*k;cam.position.y=-off[1]*k;G.render()};
 return V}
