// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// 3D side view for Ember Fist. Characters and dungeon props: KayKit (CC0), see assets/*/LICENSE-*.txt. three.js is MIT.
import {stage as mkStage,THREE} from '../shared/gl.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
import {VRMLoaderPlugin,VRMUtils} from 'three-vrm';
const GR=(()=>{const t=new THREE.DataTexture(new Uint8Array([95,95,95,255,170,170,170,255,235,235,235,255,255,255,255,255]),4,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
const OUT=new THREE.MeshBasicMaterial({color:0x0b0610,side:THREE.BackSide});OUT.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=normalize(objectNormal)*0.03;')};
export const UNIT=72,CH=1.4;
const HIDE={Knight:['1H_Sword_Offhand','Badge_Shield','Round_Shield','Spike_Shield','2H_Sword'],Barbarian:['1H_Axe_Offhand','2H_Axe','Mug'],Mage:['Spellbook','Spellbook_open','2H_Staff'],Skeleton_Warrior:[],Skeleton_Mage:[],Skeleton_Minion:[],Rogue:['Knife_Offhand','1H_Crossbow','2H_Crossbow','Throwable']};
const CLIP={idle:'Idle',walk:'Running_B',punch:'1H_Melee_Attack_Slice_Horizontal',kick:'2H_Melee_Attack_Spin',special:'2H_Melee_Attack_Slice',block:'Blocking',hit:'Hit_A',jump:'Jump_Idle',ko:'Death_A',win:'Cheer'};
const ONCE=new Set(['punch','kick','special','hit','ko','win']);
const TOTAL={punch:.29,kick:.43,special:.63};
const STG=[
 {sky:['#3a70e6','#ff8fba','#ffd9a8'],fog:0xffc8d0,stone:0xa890a8,floor:0x9c7a78,glow:0xffb35a,gate:0xd9433a,lamp:0xffc27a,rock:0x8a7a8e,grass:0x7fd36a,leaf:0xff9ec0,cloud:0xfff1f2,petal:0xffb7d0,amb:0xffeef6,ground:0xb88ab0,key:0xffe9c8},
 {sky:['#1f9fc4','#7fe0c8','#e6ffd8'],fog:0xcdf3e4,stone:0xc4d8cc,floor:0x6f9a86,glow:0x7dffd0,gate:0x2f9a7e,lamp:0x9dffe0,rock:0x6e8a86,grass:0x5fdc8a,leaf:0x3fc07a,cloud:0xf2fffa,petal:0xc8ffe8,amb:0xeafff8,ground:0x6aa89a,key:0xe6fff0},
 {ruins:1,sky:['#2a3a5c','#7a8fb0','#ffd9a0'],fog:0xb8c4d8,stone:0xcab0b8,floor:0x8a6470,glow:0xff6a3a,gate:0xb02a2a,lamp:0xff8a4a,rock:0x6e5a66,grass:0xd8a04a,leaf:0xff7a3a,cloud:0xffd8c0,petal:0xffa050,amb:0xffd8e0,ground:0x9a5a6a,key:0xffc890}];
export async function create(canvas){
 const G=mkStage(canvas,{bloom:.32,thr:.82,rad:.6,exposure:.95}),{scene,cam}=G;
 const ld=new GLTFLoader(),cache={};
 const get=async u=>cache[u]||(cache[u]=await ld.loadAsync(u));
 const V={G,rigs:[],flick:[],stageGrp:null,ball:[]};
 V.load=async names=>{for(const n of names)await get('../assets/chars/'+n+'.glb');for(const n of['floor_tile_large','wall','pillar_decorated','banner_red','banner_blue','torch_mounted','barrel_small','crates_stacked'])await get('../assets/props/'+n+'.glb')};
 const prop=(n,x,y,z,s=.55,ry=0)=>{const o=SU.clone(cache['../assets/props/'+n+'.glb'].scene);o.scale.setScalar(s);o.position.set(x,y,z);o.rotation.y=ry;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return o};
 // lights
 const hemi=new THREE.HemisphereLight(0xffffff,0x221122,.75);scene.add(hemi);
 const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(-3,6,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-5,right:5,top:4,bottom:-2,near:1,far:20});key.shadow.bias=-.0005;key.shadow.radius=4;scene.add(key);
 const fill=new THREE.DirectionalLight(0xfff2e6,1.0);fill.position.set(0,2.5,9);scene.add(fill);
 const rim=new THREE.DirectionalLight(0x88aaff,1.8);rim.position.set(4,3,-4);scene.add(rim);
const N=140,pp=new Float32Array(N*3);for(let i=0;i<N;i++){pp[i*3]=(Math.random()-.5)*12;pp[i*3+1]=Math.random()*3.5;pp[i*3+2]=(Math.random()-.5)*3}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
 const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xff9a4d,size:.12,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=32;const q=c.getContext('2d'),r=q.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(1,'#fff0');q.fillStyle=r;q.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})()}));scene.add(dust);
 V.setStage=i=>{const S=STG[i];if(V.stageGrp)scene.remove(V.stageGrp);const g=new THREE.Group();V.stageGrp=g;V.flick=[];
  const TM=(c,e=0)=>new THREE.MeshToonMaterial({color:c,gradientMap:GR,emissive:e,emissiveIntensity:e?.6:0});
  { // painted sky
   const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,256);S.sky.forEach((col,k)=>q.addColorStop(k/(S.sky.length-1),col));x.fillStyle=q;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t;scene.fog=new THREE.Fog(S.fog,22,70)}
  // arena disc with glowing runes
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(7.5,8,.5,48),TM(S.stone));disc.position.y=-.27;disc.receiveShadow=true;g.add(disc);
  const hx=n=>'#'+n.toString(16).padStart(6,'0'),ft=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),R=n=>{n=Math.sin(n*127.1)*43758.5;return n-Math.floor(n)};x.fillStyle=hx(S.floor);x.fillRect(0,0,1024,1024);
   for(let i=0;i<14;i++)for(let j=0;j<14;j++){const px=i*74-20+(j%2)*37,py=j*74-20,sh=R(i*14+j);x.fillStyle=`rgba(${sh>.5?'255,255,255':'0,0,0'},${.05+sh*.08})`;x.fillRect(px+3,py+3,68,68)}
   x.strokeStyle='rgba(30,10,30,.35)';x.lineWidth=3;for(let i=0;i<15;i++){x.beginPath();x.moveTo(i*74-20,0);x.lineTo(i*74-20,1024);x.stroke();x.beginPath();x.moveTo(0,i*74-20);x.lineTo(1024,i*74-20);x.stroke()}
   const g=x.createRadialGradient(512,512,250,512,512,512);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.72,hx(S.grass)+'88');g.addColorStop(1,hx(S.grass)+'dd');x.fillStyle=g;x.fillRect(0,0,1024,1024);
   for(let i=0;i<420;i++){const a2=R(i)*6.283,r=(.55+R(i+9)*.45)*480,gx=512+Math.cos(a2)*r,gy=512+Math.sin(a2)*r;x.strokeStyle=R(i+3)>.5?hx(S.grass):'#fff6';x.lineWidth=3;x.beginPath();x.moveTo(gx,gy);x.lineTo(gx+R(i+5)*10-5,gy-14-R(i+7)*12);x.stroke()}
   for(let i=0;i<90;i++){const a2=R(i+50)*6.283,r=(.5+R(i+60)*.5)*470;x.fillStyle=hx(S.petal);x.beginPath();x.arc(512+Math.cos(a2)*r,512+Math.sin(a2)*r,4+R(i)*5,0,6.3);x.fill()}
   const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})();
  const top=new THREE.Mesh(new THREE.CircleGeometry(7.5,48).rotateX(-Math.PI/2),new THREE.MeshToonMaterial({map:ft,gradientMap:GR}));top.position.y=-.015;top.receiveShadow=true;g.add(top);
  for(const [r1,r2,o] of[[5.6,5.75,.9],[4.1,4.2,.6],[2.2,2.28,.5]]){const ring=new THREE.Mesh(new THREE.RingGeometry(r1,r2,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:S.glow,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));ring.position.y=.01;g.add(ring);(V.runes=V.runes||[]).push(ring)}
  for(let k=0;k<12;k++){const a=k/12*6.283;if(Math.sin(a)>.45)continue;const m=new THREE.Mesh(new THREE.PlaneGeometry(.18,.5).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:S.glow,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(Math.cos(a)*4.9,.012,Math.sin(a)*4.9);m.rotation.y=-a;g.add(m)}
  // back gate: two pillars, red beam, hanging lanterns
  if(S.ruins){const st=TM(S.stone);for(const [px,h,rz] of[[-3.8,4.2,.05],[3.9,3.1,-.07],[-5.6,2,.1],[5.8,2.4,-.04]]){const c=new THREE.Mesh(new THREE.BoxGeometry(.7,h,.7),st);c.position.set(px,h/2,-2.8);c.rotation.z=rz;c.castShadow=true;g.add(c);const cap=new THREE.Mesh(new THREE.BoxGeometry(.95,.22,.95),st);cap.position.set(px,h+.1,-2.8);g.add(cap)}const ar=new THREE.Mesh(new THREE.TorusGeometry(3.8,.34,8,20,Math.PI*.62),st);ar.position.set(-.2,3.4,-2.8);ar.rotation.z=Math.PI*.19;g.add(ar)}else
  for(const sx of[-3.6,3.6]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.2,.26,4.2,10),TM(S.gate));p.position.set(sx,2,-2.6);p.castShadow=true;g.add(p);const o=new THREE.Mesh(new THREE.CylinderGeometry(.26,.33,.4,10),TM(S.stone));o.position.set(sx,.2,-2.6);g.add(o)}
  if(!S.ruins){const beam=new THREE.Mesh(new THREE.BoxGeometry(8.6,.34,.5),TM(S.gate));beam.position.set(0,4,-2.6);g.add(beam);const beam2=new THREE.Mesh(new THREE.BoxGeometry(9.6,.22,.6),TM(S.gate));beam2.position.set(0,4.5,-2.6);g.add(beam2);}
  if(!S.ruins)for(const sx of[-2.2,-.7,.9,2.4]){const l=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),new THREE.MeshBasicMaterial({color:S.lamp}));l.position.set(sx,3.4,-2.5);g.add(l);const rope=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.5,4),TM(0x2a1a14));rope.position.set(sx,3.75,-2.5);g.add(rope);const pl=new THREE.PointLight(S.lamp,1.6,6,1.6);pl.position.set(sx,3.2,-2);g.add(pl);V.flick.push(pl)}
  { // grass tufts and glowing flowers around the rim
   const gm=TM(S.grass,S.grass),fm=new THREE.MeshBasicMaterial({color:S.petal}),R=n=>{n=Math.sin(n*91.7)*43758.5;return n-Math.floor(n)};
   for(let i=0;i<46;i++){const a=R(i+100)*6.283,r=5.9+R(i+103)*1.5;if(Math.sin(a)*r>2.6)continue;const f=new THREE.Mesh(new THREE.SphereGeometry(.06+R(i)*.04,8,6),fm);f.position.set(Math.cos(a)*r,.55+R(i+5)*.35,Math.sin(a)*r);g.add(f);(V.glints=V.glints||[]).push(f)}
  }
  { // stone lanterns, low mist, fireflies
   const st=TM(S.stone),lm=new THREE.MeshBasicMaterial({color:S.lamp}),OL=new THREE.MeshBasicMaterial({color:0x2a1428,side:THREE.BackSide});
   for(const [lx,lz,sc] of[[-3.3,-3.4,1],[3.4,-3.6,1],[-6.2,-1.2,.8],[6.3,-1.4,.8]]){const L=new THREE.Group();
    const part=(geo,m,y)=>{const o=new THREE.Mesh(geo,m);o.position.y=y;L.add(o);if(m!==lm){const h=new THREE.Mesh(geo,OL);h.position.y=y;h.scale.setScalar(1.08);L.add(h)}};
    part(new THREE.CylinderGeometry(.34,.4,.22,8),st,.11);part(new THREE.CylinderGeometry(.12,.15,1.05,8),st,.75);part(new THREE.CylinderGeometry(.3,.26,.14,8),st,1.34);part(new THREE.BoxGeometry(.4,.4,.4),lm,1.6);part(new THREE.ConeGeometry(.5,.34,8),st,1.97);part(new THREE.SphereGeometry(.07,8,6),st,2.2);
    L.position.set(lx,0,lz);L.scale.setScalar(sc*1.15);g.add(L);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex(),color:S.lamp,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(2.2,2.2,1);gl.position.set(lx,1.6*sc*1.15,lz+.2);g.add(gl)}
   const mm=new THREE.SpriteMaterial({map:cloudTex(),color:S.cloud,transparent:true,opacity:.12,depthWrite:false});for(let k=0;k<12;k++){const sp=new THREE.Sprite(mm);sp.scale.set(7+(k%3)*2,1.6,1);sp.position.set(-12+k*2.2,.45+(k%4)*.1,-3-(k%5)*1.6);g.add(sp)}
   const FN=70,fa=new Float32Array(FN*3);for(let k=0;k<FN;k++){fa[k*3]=(Math.random()-.5)*12;fa[k*3+1]=.3+Math.random()*3.2;fa[k*3+2]=-6+Math.random()*7}
   const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fa,3));const ff=new THREE.Points(fg,new THREE.PointsMaterial({color:S.lamp,size:.16,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending,map:cloudTex()}));ff.frustumCulled=false;g.add(ff);V.ff=ff}
  // floating islands and clouds in the distance
  { // painted backdrop: misty ridges, soft cloud banks, light haze (no 3D cones)
   const W=2048,H=640,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),rg=n=>{n=Math.sin(n*57.3)*43758.5;return n-Math.floor(n)},mixc=(a,b,t)=>{const A=[a>>16&255,a>>8&255,a&255],B=[b>>16&255,b>>8&255,b&255];return`rgb(${A.map((q,i)=>q+(B[i]-q)*t|0)})`};
   const ridge=(base,amp,col,seed,al)=>{x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=8){const u=i/W*6.283;const y=base-amp*(.5+.28*Math.sin(u*1.3+seed)+.2*Math.sin(u*3.1+seed*2)+.12*Math.sin(u*7.7+seed*3));x.lineTo(i,y)}x.lineTo(W,H);x.closePath();x.fill();x.globalAlpha=1;const gr=x.createLinearGradient(0,base-amp,0,H);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,mixc(S.fog,S.fog,0)+'');x.globalAlpha=.55;x.fillStyle=gr;x.fill();x.globalAlpha=1};
   ridge(430,170,mixc(S.rock,S.fog,.72),1,.85);ridge(500,150,mixc(S.rock,S.fog,.5),2.4,.9);ridge(570,120,mixc(S.rock,S.fog,.3),4.1,.95);
   for(let i=0;i<12;i++){const cx=rg(i)*W,cy=90+rg(i+7)*230,r=50+rg(i+3)*80,gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,mixc(S.cloud,0xffffff,.4).replace('rgb','rgba').replace(')',',.5)'));gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.save();x.translate(cx,cy);x.scale(2.4,.7);x.translate(-cx,-cy);x.beginPath();x.arc(cx,cy,r,0,6.3);x.fill();x.restore()}
   const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;for(const [z,sc,y,o] of[[-60,1,12,.9],[-46,.75,9,.0]]){if(!o)continue;const p=new THREE.Mesh(new THREE.PlaneGeometry(190*sc,190*sc*H/W),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,opacity:o}));p.position.set(0,y,z);g.add(p)}}
  { // floating islands: lumpy painted rock, grass top, round trees, waterfalls
   V.isl=[];const R=n=>{n=Math.sin(n*91.7)*43758.5;return n-Math.floor(n)},OLm=new THREE.MeshBasicMaterial({color:0x35204a,side:THREE.BackSide}),colR=new THREE.Color(S.rock),colG=new THREE.Color(S.grass),colD=colR.clone().multiplyScalar(.42);
   const wfT=(()=>{const c=document.createElement('canvas');c.width=32;c.height=128;const q=c.getContext('2d');q.fillStyle='rgba(190,240,255,.6)';q.fillRect(0,0,32,128);for(let i=0;i<9;i++){q.fillStyle=`rgba(255,255,255,${.35+R(i)*.5})`;q.fillRect(R(i+3)*28,0,2+R(i+5)*4,128)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t})();V.wfT=wfT;
   for(let k=0;k<8;k++){const s=1.3+((k*37)%10)/6,ig=new THREE.Group(),geo=new THREE.IcosahedronGeometry(1,3),p=geo.attributes.position,cols=[];
    for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=Math.sin(x*3.1+k)*Math.cos(z*2.7+k*2)*.5+Math.sin(y*4.3+x*2)*.25;
     if(y>0)y*=.16;else{const sh=1-.62*Math.pow(-y,.9);x*=sh;z*=sh;y*=1.35+.5*Math.abs(n)}
     const a2=1+n*.18*(y<0?1.4:.4);x*=a2;z*=a2;if(y<0)y+=n*.12;p.setXYZ(i,x,y,z);
     const c=y>-.03?colG.clone().multiplyScalar(.92+R(i)*.16):colR.clone().lerp(colD,Math.min(1,-y/1.3)).multiplyScalar(.9+R(i+3)*.2);cols.push(c.r,c.g,c.b)}
    geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
    ig.add(new THREE.Mesh(geo,new THREE.MeshToonMaterial({vertexColors:true,gradientMap:GR})));const ol=new THREE.Mesh(geo,OLm);ol.scale.setScalar(1.035);ig.add(ol);
    const lf=TM(S.leaf,S.leaf),tn=TM(0x5a3a3a);for(let t=0;t<1+k%3;t++){const tx=R(k*7+t)*1.1-.55,tz=R(k*5+t)*1.1-.55,tr=new THREE.Mesh(new THREE.CylinderGeometry(.04,.06,.5,6),tn);tr.position.set(tx,.3,tz);ig.add(tr);
     const cn=new THREE.Mesh(new THREE.IcosahedronGeometry(.36,1),lf);cn.position.set(tx,.78,tz);ig.add(cn);const co=new THREE.Mesh(new THREE.IcosahedronGeometry(.39,1),OLm);co.position.copy(cn.position);ig.add(co)}
    if(k%3===0){const w=new THREE.Mesh(new THREE.PlaneGeometry(.3,2.6),new THREE.MeshBasicMaterial({map:wfT,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));w.position.set(.82,-1.3,.2);w.rotation.y=-.4;ig.add(w);
     const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex(),color:0xffffff,transparent:true,opacity:.5,depthWrite:false}));sp.scale.set(1.4,1,1);sp.position.set(.86,-2.6,.3);ig.add(sp)}
    ig.scale.setScalar(s*1.15);ig.position.set((-1.9+k*.5)*7,2+((k*53)%9)*.9-3,-12-((k*29)%8)*2.2);ig.userData.ph=k;g.add(ig);V.isl.push(ig)}
  }
  const cm=new THREE.SpriteMaterial({map:cloudTex(),color:S.cloud,transparent:true,opacity:.55,depthWrite:false});
  for(let k=0;k<14;k++){const sp=new THREE.Sprite(cm);const w=8+((k*17)%7)*2;sp.scale.set(w,w*.45,1);sp.position.set(-30+k*4.6,3.5+((k*13)%6)*1.1,-26-((k*7)%5)*3);g.add(sp)}
  { // big sun glow + blossom tree
   const sm=new THREE.SpriteMaterial({map:cloudTex(),color:S.glow,transparent:true,opacity:.4,depthWrite:false,blending:THREE.AdditiveBlending});const sun=new THREE.Sprite(sm);sun.scale.set(24,24,1);sun.position.set(5,8,-38);g.add(sun);
   if(!S.ruins){const OL=new THREE.MeshBasicMaterial({color:0x3a1a3a,side:THREE.BackSide}),lf=TM(S.leaf,S.leaf);for(const [tx,tz] of[[-5,-15],[6,-19]]){
    const tr=new THREE.Mesh(new THREE.CylinderGeometry(.28,.5,5,8),TM(0x5a3a3a));tr.position.set(tx,2.5,tz);tr.rotation.z=.08;g.add(tr);
    for(const [dx,dy,dz,r] of[[0,6,0,2.3],[-2,5.2,.4,1.7],[2.1,5.6,-.3,1.8],[.4,7.6,.2,1.6],[-1.2,7,-.5,1.5]]){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),lf);b.position.set(tx+dx,dy,tz+dz);g.add(b);const o=new THREE.Mesh(new THREE.IcosahedronGeometry(r*1.07,1),OL);o.position.copy(b.position);g.add(o)}}}
  }
  // drifting petals
  const PN=110,pa=new Float32Array(PN*3);for(let k=0;k<PN;k++){pa[k*3]=(Math.random()-.5)*16;pa[k*3+1]=Math.random()*6;pa[k*3+2]=-3+Math.random()*7}
  const pg2=new THREE.BufferGeometry();pg2.setAttribute('position',new THREE.BufferAttribute(pa,3));const petals=new THREE.Points(pg2,new THREE.PointsMaterial({color:S.petal,size:.16,transparent:true,opacity:.9,depthWrite:false,map:cloudTex(),alphaTest:.05}));petals.frustumCulled=false;g.add(petals);V.petals=petals;
  scene.add(g);hemi.color.set(S.amb);hemi.groundColor.set(S.ground);key.color.set(S.key)};
 function cloudTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.55,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
 // original anime head (big eyes, spiky hair) fitted onto the head bone of a rig
function animeFace(eye){const c=document.createElement('canvas');c.width=512;c.height=384;const g=c.getContext('2d');
 for(const sx of[-1,1]){const cx=256+sx*108,cy=205;g.save();g.translate(cx,cy);g.scale(sx,1);
  g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,58,70,0,0,6.3);g.fill();
  const ir=g.createLinearGradient(0,-60,0,66);ir.addColorStop(0,'#1a1030');ir.addColorStop(.35,eye);ir.addColorStop(1,'#ffffff');g.fillStyle=ir;g.beginPath();g.ellipse(2,6,46,62,0,0,6.3);g.fill();
  g.fillStyle='#120a1e';g.beginPath();g.ellipse(2,4,22,30,0,0,6.3);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(-16,-22,15,19,0,0,6.3);g.fill();g.beginPath();g.ellipse(18,28,8,9,0,0,6.3);g.fill();
  g.strokeStyle='#120a1e';g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(-64,-14);g.quadraticCurveTo(-30,-84,56,-52);g.stroke();
  g.lineWidth=8;g.beginPath();g.moveTo(-58,-96);g.quadraticCurveTo(-8,-122,54,-100);g.stroke();g.restore()}
 g.strokeStyle='#8a3a3a';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(236,320);g.quadraticCurveTo(256,338,276,320);g.stroke();
 g.fillStyle='rgba(255,110,120,.35)';for(const sx of[-1,1]){g.beginPath();g.ellipse(256+sx*150,290,30,14,0,0,6.3);g.fill()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function addHead(root,name,P){const hd=root.getObjectByName('head'),hm=root.getObjectByName(name+'_Head');if(!hd||!hm||!P)return;
 root.updateMatrixWorld(true);hm.geometry.computeBoundingBox();const bb=hm.geometry.boundingBox,sz=new THREE.Vector3();bb.getSize(sz);
 const cw=new THREE.Vector3();bb.getCenter(cw);cw.applyMatrix4(hm.matrixWorld);const ws=new THREE.Vector3();hm.getWorldScale(ws);const bs=new THREE.Vector3();hd.getWorldScale(bs);
 const r=Math.max(sz.x,sz.y,sz.z)*.5*ws.x/bs.x*.62;
 const grp=new THREE.Group();const q=new THREE.Quaternion();hd.getWorldQuaternion(q);grp.quaternion.copy(q.invert()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),P.yaw||0));hd.add(grp);grp.position.copy(hd.worldToLocal(cw.clone()));
 const T3=(col)=>new THREE.MeshToonMaterial({color:new THREE.Color(col).multiplyScalar(.5),gradientMap:GR}),OL=new THREE.MeshBasicMaterial({color:0x0b0610,side:THREE.BackSide});
 const add=(geo,mat,x,y,z,s=1,ol=1.07)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x*r,y*r,z*r);m.scale.setScalar(s);grp.add(m);if(ol){const o=new THREE.Mesh(geo,OL);o.position.copy(m.position);o.scale.setScalar(s*ol);grp.add(o)}return m};
 add(new THREE.SphereGeometry(r,28,22),T3(P.skin),0,-.02,0,1,1.05);
 const fc=new THREE.Mesh(new THREE.SphereGeometry(r*1.012,28,20,Math.PI/2-1.0,2.0,Math.PI/2-.62,1.3),new THREE.MeshBasicMaterial({map:animeFace(P.eye),transparent:true,side:THREE.DoubleSide,depthWrite:false}));grp.add(fc);
 const H=T3(P.hair);const cone=new THREE.ConeGeometry(.3*r,1.1*r,6);
 add(new THREE.SphereGeometry(r*1.1,24,16,0,6.3,0,1.75),H,0,.04,-.12,1,1.04);
 [[-.62,.78,.1,.9,.5],[0,.95,.12,1.2,0],[.62,.78,.1,.9,-.5],[-.3,.82,-.5,1,.9],[.3,.84,-.5,1,-.9]].forEach(([x,y,z,s,rz])=>{const m=add(cone,H,x,y,z,s);m.rotation.z=rz;m.rotation.x=-.5});
 [[-.6,.45,.78,.7],[-.2,.55,.9,.75],[.22,.55,.9,.75],[.62,.45,.78,.7]].forEach(([x,y,z,s],i)=>{const m=add(new THREE.ConeGeometry(.26*r,.8*r,5),H,x,y,z,s);m.rotation.x=Math.PI+.25;m.rotation.z=(i<2?.2:-.2)});
 [[-1.02,-.1,.15],[1.02,-.1,.15]].forEach(([x,y,z],i)=>{const m=add(new THREE.ConeGeometry(.26*r,1.1*r,5),H,x,y,z,1);m.rotation.x=Math.PI;m.rotation.z=i?-.12:.12});
 add(new THREE.SphereGeometry(r*1.06,20,14,0,6.3,.9,1.1),H,0,.1,-.28,1,1.04);
 if(P.long){const tail=add(new THREE.ConeGeometry(.5*r,1.9*r,7),H,0,-.55,-.85,1);tail.rotation.x=-.25}}
// ---- anime VRM body (free sample, VRM licence) driven by the KayKit fight clips (retargeted at load)
const BM={hips:'hips',spine:'spine',chest:'chest',head:'head','upperarm.l':'leftUpperArm','lowerarm.l':'leftLowerArm','hand.l':'leftHand','upperarm.r':'rightUpperArm','lowerarm.r':'rightLowerArm','hand.r':'rightHand','upperleg.l':'leftUpperLeg','lowerleg.l':'leftLowerLeg','foot.l':'leftFoot','toes.l':'leftToes','upperleg.r':'rightUpperLeg','lowerleg.r':'rightLowerLeg','foot.r':'rightFoot','toes.r':'rightToes'};
const PAR={spine:'hips',chest:'spine',head:'chest',leftUpperArm:'chest',leftLowerArm:'leftUpperArm',leftHand:'leftLowerArm',rightUpperArm:'chest',rightLowerArm:'rightUpperArm',rightHand:'rightLowerArm',leftUpperLeg:'hips',leftLowerLeg:'leftUpperLeg',leftFoot:'leftLowerLeg',leftToes:'leftFoot',rightUpperLeg:'hips',rightLowerLeg:'rightUpperLeg',rightFoot:'rightLowerLeg',rightToes:'rightFoot'};
let vrmSrc=null;const RY=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI),RYi=RY.clone().invert();
const mkVrmClips=async(vrm,v0)=>{const gl=await get('../assets/chars/Rogue.glb'),kk=SU.clone(gl.scene),mx=new THREE.AnimationMixer(kk),hm=vrm.humanoid,names=Object.keys(BM);
 const kb={};kk.traverse(o=>{const k=names.find(x=>x===o.name||x.replace('.','')===o.name);if(k)kb[k]=o});kk.updateMatrixWorld(true);const W0={},wq=new THREE.Quaternion();for(const n of names){kb[n].getWorldQuaternion(wq);W0[n]=wq.clone()}
 const hp0=new THREE.Vector3();kb.hips.getWorldPosition(hp0);vrm.scene.updateMatrixWorld(true);const vh=new THREE.Vector3();hm.getNormalizedBoneNode('hips').getWorldPosition(vh);const ratio=vh.y/hp0.y;
 const g2=await get('../assets/chars/Skeleton_Warrior.glb'),out=[];for(const c of [...gl.animations,...g2.animations.filter(x=>x.name==='Idle_Combat')]){if(!['Idle_Combat','Idle','Running_B','1H_Melee_Attack_Slice_Horizontal','2H_Melee_Attack_Spin','2H_Melee_Attack_Slice','Blocking','Hit_A','Death_A','Cheer','Running_A'].includes(c.name))continue;
  const act=mx.clipAction(c);act.play();const fr=Math.max(2,Math.ceil(c.duration*30)),times=[],qs={},ps=[];for(const n of names)qs[n]=[];
  for(let f=0;f<=fr;f++){const t=f/fr*c.duration;times.push(t);mx.setTime(t);kk.updateMatrixWorld(true);const D={};
   for(const n of names){kb[n].getWorldQuaternion(wq);D[BM[n]]=wq.clone().multiply(W0[n].clone().invert());if(v0)D[BM[n]]=RY.clone().multiply(D[BM[n]]).multiply(RYi)}
   for(const n of names){const vn=BM[n],par=PAR[vn],loc=par?D[par].clone().invert().multiply(D[vn]):D[vn].clone();qs[n].push(loc.x,loc.y,loc.z,loc.w)}
   const hp=new THREE.Vector3();kb.hips.getWorldPosition(hp);ps.push((hp.x-hp0.x)*ratio*(v0?-1:1),(hp.y-hp0.y)*ratio,(hp.z-hp0.z)*ratio*(v0?-1:1))}
  mx.stopAllAction();mx.uncacheClip(c);const tr=[];for(const n of names)tr.push(new THREE.QuaternionKeyframeTrack(hm.getNormalizedBoneNode(BM[n]).name+'.quaternion',times,qs[n]));
  const hn=hm.getNormalizedBoneNode('hips'),hb=hn.position,pp=[];for(let i=0;i<times.length;i++)pp.push(hb.x+ps[i*3],hb.y+ps[i*3+1],hb.z+ps[i*3+2]);tr.push(new THREE.VectorKeyframeTrack(hn.name+'.position',times,pp));
  out.push(new THREE.AnimationClip(c.name,c.duration,tr))}return out};
const BM2={'DEF-hips':'hips','DEF-spine.001':'spine','DEF-spine.002':'chest','DEF-head':'head','DEF-upper_arm.L':'leftUpperArm','DEF-forearm.L':'leftLowerArm','DEF-hand.L':'leftHand','DEF-upper_arm.R':'rightUpperArm','DEF-forearm.R':'rightLowerArm','DEF-hand.R':'rightHand','DEF-thigh.L':'leftUpperLeg','DEF-shin.L':'leftLowerLeg','DEF-foot.L':'leftFoot','DEF-toe.L':'leftToes','DEF-thigh.R':'rightUpperLeg','DEF-shin.R':'rightLowerLeg','DEF-foot.R':'rightFoot','DEF-toe.R':'rightToes'},UAL=['Idle_Loop','Sword_Idle','Punch_Enter','Punch_Jab','Punch_Cross','Walk_Loop','Jog_Fwd_Loop','Hit_Chest','Death01','Spell_Simple_Shoot','Spell_Simple_Idle_Loop','Sword_Attack','Dance_Loop'];
const mkUalClips=async(vrm,v0)=>{const gl=await get('../assets/chars/UAL1.glb'),kk=SU.clone(gl.scene),mx=new THREE.AnimationMixer(kk),hm=vrm.humanoid,names=Object.keys(BM2);
 const kb={};kk.traverse(o=>{const k=names.find(x=>x===o.name||x.replace('.','')===o.name);if(k)kb[k]=o});{const tp=gl.animations.find(a=>a.name==='A_TPose');mx.clipAction(tp).play();mx.setTime(0)}kk.updateMatrixWorld(true);const W0={},wq=new THREE.Quaternion();for(const n of names){kb[n].getWorldQuaternion(wq);W0[n]=wq.clone()}
 const hp0=new THREE.Vector3();kb['DEF-hips'].getWorldPosition(hp0);vrm.scene.updateMatrixWorld(true);const vh=new THREE.Vector3();hm.getNormalizedBoneNode('hips').getWorldPosition(vh);const ratio=vh.y/hp0.y;
 mx.stopAllAction();const out=[];for(const c of gl.animations){if(!UAL.includes(c.name))continue;
  const act=mx.clipAction(c);act.play();const fr=Math.max(2,Math.ceil(c.duration*30)),times=[],qs={},ps=[];for(const n of names)qs[n]=[];
  for(let f=0;f<=fr;f++){const t=f/fr*c.duration;times.push(t);mx.setTime(t);kk.updateMatrixWorld(true);const D={};
   for(const n of names){kb[n].getWorldQuaternion(wq);D[BM2[n]]=wq.clone().multiply(W0[n].clone().invert());if(v0)D[BM2[n]]=RY.clone().multiply(D[BM2[n]]).multiply(RYi)}
   for(const n of names){const vn=BM2[n],par=PAR[vn],loc=par?D[par].clone().invert().multiply(D[vn]):D[vn].clone();qs[n].push(loc.x,loc.y,loc.z,loc.w)}
   const hp=new THREE.Vector3();kb['DEF-hips'].getWorldPosition(hp);ps.push((hp.x-hp0.x)*ratio*(v0?-1:1),(hp.y-hp0.y)*ratio,(hp.z-hp0.z)*ratio*(v0?-1:1))}
  mx.stopAllAction();mx.uncacheClip(c);const tr=[];for(const n of names)tr.push(new THREE.QuaternionKeyframeTrack(hm.getNormalizedBoneNode(BM2[n]).name+'.quaternion',times,qs[n]));
  const hn=hm.getNormalizedBoneNode('hips'),hb=hn.position,pp=[];for(let i=0;i<times.length;i++)pp.push(hb.x+ps[i*3],hb.y+ps[i*3+1],hb.z+ps[i*3+2]);tr.push(new THREE.VectorKeyframeTrack(hn.name+'.position',times,pp));
  out.push(new THREE.AnimationClip(c.name,c.duration,tr))}return out};
const mkVrm=async(P)=>{const l=new GLTFLoader();l.register(p=>new VRMLoaderPlugin(p));const g=await l.loadAsync('../assets/chars/'+P.vrm+'.vrm'),vrm=g.userData.vrm,v0=vrm.meta&&vrm.meta.metaVersion==='0';
 vrm.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false}});
 const hb=new THREE.Box3().setFromObject(vrm.scene),k=CH/(hb.max.y-hb.min.y),grp=new THREE.Group();
 const clips=[...await mkVrmClips(vrm,v0),...await mkUalClips(vrm,v0)];if(v0)VRMUtils.rotateVRM0(vrm);
 if(P.cat){vrm.scene.updateMatrixWorld(true);const hd=vrm.humanoid.getNormalizedBoneNode('head'),hy=new THREE.Vector3();hd.getWorldPosition(hy);const H=hb.max.y-hy.y,cy=H*.5,
  M=c=>new THREE.MeshToonMaterial({color:c,gradientMap:GR}),w=M(0xf2f6ff),c2=M(0x35c8f0),pk=M(0xff9ec4),O=new THREE.MeshBasicMaterial({color:0x14213a,side:THREE.BackSide}),add=(g,m,x,y,z,rx,rz)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx||0,0,rz||0);hd.add(o);const h=new THREE.Mesh(g,O);h.position.copy(o.position);h.rotation.copy(o.rotation);h.scale.setScalar(1.12);hd.add(h);return o};
  add(new THREE.TorusGeometry(.108,.009,8,28,Math.PI),w,0,cy,0);
  for(const s of[-1,1]){add(new THREE.CylinderGeometry(.046,.046,.034,18),w,s*.112,cy,0,0,Math.PI/2);add(new THREE.CylinderGeometry(.03,.03,.04,16),c2,s*.116,cy,0,0,Math.PI/2);
   add(new THREE.ConeGeometry(.042,.085,3),w,s*.062,cy+.108,0,0,-s*.32);add(new THREE.ConeGeometry(.022,.05,3),pk,s*.062,cy+.1,.012,0,-s*.32)}}
 vrm.scene.scale.setScalar(k);grp.add(vrm.scene);scene.add(grp);
 const mixer=new THREE.AnimationMixer(vrm.humanoid.normalizedHumanBonesRoot),act={};for(const c of clips)act[c.name]=mixer.clipAction(c);
 return{grp,root:vrm.scene,mixer,act,cur:null,key:'',name:'vrm',vrm}};
const mkRig=async(name,P)=>{if(P&&P.vrm)return mkVrm(P);const gl=await get('../assets/chars/'+name+'.glb'),root=SU.clone(gl.scene),hide=HIDE[name]||[];
  root.traverse(o=>{if(hide.includes(o.name))o.visible=false;if(o.isMesh||o.isSkinnedMesh){o.castShadow=true;o.frustumCulled=false;const m=o.material;if(m&&m.isMeshStandardMaterial){const t=new THREE.MeshToonMaterial({color:(P&&P.outfit?new THREE.Color(1,1,1).lerp(new THREE.Color(P.outfit),.6):m.color.clone()).multiplyScalar(.52),map:m.map,gradientMap:GR});t.name=m.name;o.material=t}}});
  if(P){const nm=name;['_Helmet','_Hat','_Head'].forEach(s=>{const o=root.getObjectByName(nm+s);if(o){if(s==='_Head')addHead(root,nm,P);o.visible=false}})}
  const outs=[];root.traverse(o=>{if(o.isSkinnedMesh&&o.visible){const m=new THREE.SkinnedMesh(o.geometry,OUT);m.bind(o.skeleton,o.bindMatrix);m.frustumCulled=false;outs.push([o.parent,m])}});outs.forEach(([p,m])=>p.add(m));
  const box=new THREE.Box3().setFromObject(root);const k=CH/ (name.startsWith('Skeleton')?1.9:2.0);root.scale.set(k*(P?.86:1),k*(P?1.06:1),k*(P?.86:1));
  const grp=new THREE.Group();grp.add(root);scene.add(grp);
  const mixer=new THREE.AnimationMixer(root),act={};for(const c of gl.animations)act[c.name]=mixer.clipAction(c);
  return{grp,root,mixer,act,cur:null,key:'',name,gl}};
 V.setFighters=async(a,b,pa,pb)=>{for(const r of V.rigs){scene.remove(r.grp)}V.rigs=[await mkRig(a,pa),await mkRig(b,pb)]};
 const CLIPV={idle:'Sword_Idle',walk:'Walk_Loop',punch:'Punch_Jab',special:'Spell_Simple_Shoot',hit:'Hit_Chest',ko:'Death01',win:'Dance_Loop'};
 function play(r,st,at){const key=st+(at?at.type:'');if(r.key===key)return;r.key=key;const nm=(r.vrm&&CLIPV[st])||CLIP[st]||'Idle',nx=r.act[nm]||r.act[CLIP[st]]||r.act.Idle;if(!nx)return;nx.reset();nx.enabled=true;
  if(ONCE.has(st)){nx.setLoop(THREE.LoopOnce,1);nx.clampWhenFinished=true;const T=TOTAL[st];nx.timeScale=T?nx.getClip().duration/T:1}else{nx.setLoop(THREE.LoopRepeat,Infinity);nx.timeScale=1}
  nx.play();if(r.cur&&r.cur!==nx)r.cur.crossFadeTo(nx,.08,false);r.cur=nx}
 const ballG=new THREE.SphereGeometry(.16,16,12),ballM=new THREE.MeshBasicMaterial({color:0xfff0b0});
 V.frame=(rdt,dt,P,E,pr,L,off,zoom,t)=>{
  [P,E].forEach((f,i)=>{const r=V.rigs[i];if(!r)return;play(r,f.st==='win'?'win':f.st,f.at);r.mixer.update(dt);r.vrm&&r.vrm.update(dt);
   r.grp.position.set((f.x-L/2)/UNIT,f.y/UNIT,0);const ty=f.face>0?Math.PI/2:-Math.PI/2;r.grp.rotation.y+=(ty-r.grp.rotation.y)*Math.min(1,rdt*16);if(f.st==='walk'&&r.cur)r.cur.timeScale=Math.min(1.6,Math.abs(f.vx||0)/70)+.3});
  while(V.ball.length<pr.length){const m=new THREE.Mesh(ballG,ballM);const l=new THREE.PointLight(0xffa040,6,4);m.add(l);scene.add(m);V.ball.push(m)}
  V.ball.forEach((m,i)=>{const p=pr[i];m.visible=!!p;if(p)m.position.set((p.x-L/2)/UNIT,p.h/UNIT,.05)});
  if(V.petals){const pa=V.petals.geometry.attributes.position;for(let k=0;k<pa.count;k++){pa.array[k*3]+=Math.sin(t*.8+k)*rdt*.25+rdt*.22;pa.array[k*3+1]-=rdt*(.35+(k%5)*.06);if(pa.array[k*3+1]<0){pa.array[k*3+1]=6;pa.array[k*3]=(Math.random()-.5)*16}if(pa.array[k*3]>8)pa.array[k*3]=-8}pa.needsUpdate=true}
  if(V.wfT)V.wfT.offset.y-=rdt*.7;
  if(V.isl)for(const ig of V.isl)ig.position.y+=Math.sin(t*.6+ig.userData.ph)*rdt*.25;
  if(V.runes)V.runes.forEach((r,k)=>r.material.opacity=.45+.4*Math.sin(t*2+k*1.7));
  {const a=dust.geometry.attributes.position;for(let i=0;i<N;i++){a.array[i*3+1]+=rdt*.3;a.array[i*3]+=Math.sin(t*.5+i)*rdt*.05;if(a.array[i*3+1]>3.6)a.array[i*3+1]=0}a.needsUpdate=true}
  if(V.ff){const a=V.ff.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i]+=Math.sin(t*.7+i)*rdt*.25;a[i+1]+=Math.cos(t*.9+i*1.3)*rdt*.2}V.ff.geometry.attributes.position.needsUpdate=true}
  V.flick.forEach((l,i)=>{l.intensity=1.8+Math.sin(t*9+i*2)*.4+Math.sin(t*23+i)*.2});
  const asp=innerWidth/innerHeight,fov=cam.fov*Math.PI/180,wUnits=Math.max(Math.abs(P.x-E.x)/UNIT*1.5+.6,2.0),d0=Math.max(wUnits/(2*Math.tan(fov/2)*asp),2.35/(2*Math.tan(fov/2)))/(1+zoom*1.5),k=Math.min(1,dt*5);V.cd=V.cd?V.cd+(d0-V.cd)*k:d0;const dist=V.cd;
  const lim=L/UNIT*.3,m0=Math.max(-lim,Math.min(lim,((P.x+E.x)/2-L/2)/UNIT));V.cm=V.cm===undefined?m0:V.cm+(m0-V.cm)*k;const mid=V.cm;cam.position.set(mid+off[0]*.004,1.25+off[1]*.004+(asp<1?.3:0),dist);cam.lookAt(mid,1.0-(asp<1?.05:0),0);cam.rotation.z+=off[2];
  for(let i=fxl.length-1;i>=0;i--){const f=fxl[i];f.t+=rdt;if(f.t<0)continue;f.m.visible=true;const k=Math.min(1,f.t/f.dur);f.fn(k,f.m);if(k>=1){scene.remove(f.m);fxl.splice(i,1)}}
  G.render()};
 // ---- combat VFX
 const fxl=[],cres=(()=>{const sh=new THREE.Shape();for(let i=0;i<=16;i++){const a=-1.25+i/16*2.5;sh[i?'lineTo':'moveTo'](Math.cos(a),Math.sin(a))}for(let i=16;i>=0;i--){const a=-1.25+i/16*2.5,r=1-.5*Math.cos(a*1.25);sh.lineTo(Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(sh)})();
 const starG=(()=>{const sh=new THREE.Shape();for(let i=0;i<16;i++){const a=i/16*6.283,r=i%2?.22:(i%4===0?1:.7);sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(sh)})();
 const ringG2=new THREE.RingGeometry(.86,1,48).rotateX(-Math.PI/2),shardG=new THREE.BoxGeometry(.05,.05,.16);
 const addM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 const sgT=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,64);q.addColorStop(0,'#fff');q.addColorStop(.22,'rgba(200,250,255,.95)');q.addColorStop(.55,'rgba(80,200,255,.45)');q.addColorStop(1,'rgba(40,120,255,0)');x.fillStyle=q;x.fillRect(0,0,4,64);return new THREE.CanvasTexture(c)})(),addT=c=>new THREE.MeshBasicMaterial({map:sgT,color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),
  cres2=(()=>{const n=28,pos=[],uv=[],idx=[];for(let i=0;i<=n;i++){const u=i/n,a=-1.25+u*2.5,w=Math.pow(Math.sin(u*Math.PI),.7)*.6,ri=1-w;pos.push(Math.cos(a),Math.sin(a),0,Math.cos(a)*ri,Math.sin(a)*ri,0);uv.push(u,1,u,0);if(i<n){const b=i*2;idx.push(b,b+1,b+2,b+1,b+3,b+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g})();
 const spawn=(m,dur,fn,delay=0)=>{m.visible=!delay;scene.add(m);fxl.push({m,t:-delay,dur,fn})};
 V.fx=(kind,lx,ly,face,L,col=0xffd9a0)=>{const X=(lx-L/2)/UNIT,Y=ly/UNIT;
  if(kind==='slash'){const back=new THREE.Mesh(cres,new THREE.MeshBasicMaterial({color:0x0a2a44,transparent:true,depthWrite:false,side:THREE.DoubleSide})),m=new THREE.Mesh(cres2,addT(0xffffff));[back,m].forEach((o,i)=>{o.position.set(X+face*.55,Y+.75,.45+i*.01);spawn(o,.2,(k,o2)=>{const s=(.6+k*.55)*(i?1:1.08);o2.scale.set(s*face,s*.95,1);o2.rotation.z=(-.9+k*1.5)*-face;o2.material.opacity=(1-k)*(i?.95:.6)},.09)});for(const j of[0,1]){const w=new THREE.Mesh(cres2,addT(j?0x6fd0ff:0xffffff));w.position.set(X+face*.5,Y+.7,.5);spawn(w,.3,(k,o2)=>{const s=.8+k*.6+j*.25;o2.scale.set(s*face*(j?1:-1),s*.45,1);o2.rotation.z=(-.4+k*2.2)*-face+j*.7;o2.material.opacity=(1-k)*.45},.06+j*.04)}}
  else if(kind==='spin'){const m=new THREE.Mesh(ringG2,addM(0xffc680));m.position.set(X,.06,0);spawn(m,.32,(k,o)=>{o.scale.setScalar(.5+k*1.7);o.material.opacity=(1-k)*.9},.1);const m2=new THREE.Mesh(cres,addM(0xfff0d0));m2.position.set(X+face*.5,Y+.4,.4);m2.rotation.z=1.57;spawn(m2,.22,(k,o)=>{const s=.7+k*.5;o.scale.set(s*2,s*.8,1);o.material.opacity=(1-k)*.9},.1)}
  else{const c=kind==='block'?0x8fd0ff:col,st=new THREE.Mesh(starG,addM(c));st.position.set(X,Y,.6);st.rotation.z=Math.random()*6;spawn(st,.16,(k,o)=>{const s=(.25+Math.pow(k,.5)*1.05)*(kind==='block'?.7:1);o.scale.setScalar(s);o.material.opacity=(1-k*k)});
   const co=new THREE.Mesh(new THREE.CircleGeometry(.22,16),addM(0xffffff));co.position.set(X,Y,.62);spawn(co,.1,(k,o)=>{o.scale.setScalar(1+k*1.2);o.material.opacity=1-k});
   const rg=new THREE.Mesh(ringG2,addM(c));rg.position.set(X,.05,0);spawn(rg,.35,(k,o)=>{o.scale.setScalar(.3+k*1.5);o.material.opacity=(1-k)*.7});
   for(let i=0;i<8;i++){const sh=new THREE.Mesh(shardG,addM(0xffe6b0)),a=(Math.random()-.5)*2.4+(face>0?0:Math.PI),sp=2.5+Math.random()*3;const vx=Math.cos(a)*sp,vy=Math.abs(Math.sin(a))*sp*.8+1.5;spawn(sh,.45,(k,o)=>{const t=k*.45;o.position.set(X+vx*t,Y+vy*t-5*t*t,.5);o.rotation.z=Math.atan2(vy-10*t,vx);o.material.opacity=1-k})}}};
 V.proj=(lx,ly,L)=>{const v=new THREE.Vector3((lx-L/2)/UNIT,ly/UNIT,0).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 return V}
