// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// 3D side view for Ember Fist. Characters and dungeon props: KayKit (CC0), see assets/*/LICENSE-*.txt. three.js is MIT.
import {stage as mkStage,THREE} from '../shared/gl.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
const GR=(()=>{const t=new THREE.DataTexture(new Uint8Array([95,95,95,255,170,170,170,255,235,235,235,255,255,255,255,255]),4,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
const OUT=new THREE.MeshBasicMaterial({color:0x0b0610,side:THREE.BackSide});OUT.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=normalize(objectNormal)*0.03;')};
export const UNIT=72,CH=1.4;
const HIDE={Knight:['1H_Sword_Offhand','Badge_Shield','Round_Shield','Spike_Shield','2H_Sword'],Barbarian:['1H_Axe_Offhand','2H_Axe','Mug'],Mage:['Spellbook','Spellbook_open','2H_Staff'],Skeleton_Warrior:[],Skeleton_Mage:[],Skeleton_Minion:[],Rogue:['Knife_Offhand','1H_Crossbow','2H_Crossbow','Throwable']};
const CLIP={idle:'Idle',walk:'Running_B',punch:'1H_Melee_Attack_Slice_Horizontal',kick:'2H_Melee_Attack_Spin',special:'2H_Melee_Attack_Slice',block:'Blocking',hit:'Hit_A',jump:'Jump_Idle',ko:'Death_A',win:'Cheer'};
const ONCE=new Set(['punch','kick','special','hit','ko','win']);
const TOTAL={punch:.29,kick:.43,special:.63};
const STG=[{fog:0x1a0f22,bg:0x120a1a,torch:0xff9a4a,amb:0x6a4a7a,key:0xffd9b0},{fog:0x06201f,bg:0x041513,torch:0x5fffc0,amb:0x3a7a70,key:0xb8fff0},{fog:0x240804,bg:0x180503,torch:0xff4a1a,amb:0x7a3a2a,key:0xffb080}];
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
 const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xff9a4d,size:.06,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(dust);
 V.setStage=i=>{const S=STG[i];if(V.stageGrp)scene.remove(V.stageGrp);const g=new THREE.Group();V.stageGrp=g;V.flick=[];
  for(let x=-3;x<=3;x++)for(let z=-1;z<=2;z++)g.add(prop('floor_tile_large',x*2.2,-.05,z*2.2-.2,.55));
  for(let x=-4;x<=4;x++){g.add(prop('wall',x*2.2,0,-1.9));g.add(prop('wall',x*2.2,2.2,-1.9))}
  for(const x of[-4.4,0,4.4])g.add(prop('pillar_decorated',x,0,-1.4,.55));
  for(const [x,n] of[[-2.2,'banner_red'],[2.2,'banner_blue'],[-6.6,'banner_blue'],[6.6,'banner_red']])g.add(prop(n,x,.55,-1.33,.5));
  for(const x of[-1.1,1.1,-3.3,3.3]){const t=prop('torch_mounted',x,1.3,-1.4,.6);g.add(t);const l=new THREE.PointLight(S.torch,9,6,1.6);l.position.set(x,1.7,-1.0);l.castShadow=false;g.add(l);V.flick.push(l)}
  g.add(prop('barrel_small',-3.2,0,-.95,.6),prop('crates_stacked',3.5,0,-.9,.45));
  for(const [sx,rz] of[[-3.2,.35],[0,.3],[3.4,.4]]){const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.1,5.5),new THREE.MeshBasicMaterial({color:0xffe2a8,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));sh.position.set(sx,2.2,-1.2);sh.rotation.z=rz;g.add(sh)}
  scene.add(g);scene.background=new THREE.Color(S.bg);scene.fog=new THREE.Fog(S.fog,9,26);hemi.color.set(S.amb);key.color.set(S.key)};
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
 if(P.long){const tail=add(new THREE.ConeGeometry(.5*r,1.9*r,7),H,0,-.55,-.85,1);tail.rotation.x=-.25}}
const mkRig=async(name,P)=>{const gl=await get('../assets/chars/'+name+'.glb'),root=SU.clone(gl.scene),hide=HIDE[name]||[];
  root.traverse(o=>{if(hide.includes(o.name))o.visible=false;if(o.isMesh||o.isSkinnedMesh){o.castShadow=true;o.frustumCulled=false;const m=o.material;if(m&&m.isMeshStandardMaterial){const t=new THREE.MeshToonMaterial({color:m.color.clone().multiplyScalar(.5),map:m.map,gradientMap:GR});t.name=m.name;o.material=t}}});
  if(P){const nm=name;['_Helmet','_Hat','_Head'].forEach(s=>{const o=root.getObjectByName(nm+s);if(o){if(s==='_Head')addHead(root,nm,P);o.visible=false}})}
  const outs=[];root.traverse(o=>{if(o.isSkinnedMesh&&o.visible){const m=new THREE.SkinnedMesh(o.geometry,OUT);m.bind(o.skeleton,o.bindMatrix);m.frustumCulled=false;outs.push([o.parent,m])}});outs.forEach(([p,m])=>p.add(m));
  const box=new THREE.Box3().setFromObject(root);const k=CH/ (name.startsWith('Skeleton')?1.9:2.0);root.scale.setScalar(k);
  const grp=new THREE.Group();grp.add(root);scene.add(grp);
  const mixer=new THREE.AnimationMixer(root),act={};for(const c of gl.animations)act[c.name]=mixer.clipAction(c);
  return{grp,root,mixer,act,cur:null,key:'',name,gl}};
 V.setFighters=async(a,b,pa,pb)=>{for(const r of V.rigs){scene.remove(r.grp)}V.rigs=[await mkRig(a,pa),await mkRig(b,pb)]};
 function play(r,st,at){const key=st+(at?at.type:'');if(r.key===key)return;r.key=key;const nm=CLIP[st]||'Idle',nx=r.act[nm]||r.act.Idle;if(!nx)return;nx.reset();nx.enabled=true;
  if(ONCE.has(st)){nx.setLoop(THREE.LoopOnce,1);nx.clampWhenFinished=true;const T=TOTAL[st];nx.timeScale=T?nx.getClip().duration/T:1}else{nx.setLoop(THREE.LoopRepeat,Infinity);nx.timeScale=1}
  nx.play();if(r.cur&&r.cur!==nx)r.cur.crossFadeTo(nx,.08,false);r.cur=nx}
 const ballG=new THREE.SphereGeometry(.16,16,12),ballM=new THREE.MeshBasicMaterial({color:0xfff0b0});
 V.frame=(rdt,dt,P,E,pr,L,off,zoom,t)=>{
  [P,E].forEach((f,i)=>{const r=V.rigs[i];if(!r)return;play(r,f.st==='win'?'win':f.st,f.at);r.mixer.update(dt);
   r.grp.position.set((f.x-L/2)/UNIT,f.y/UNIT,0);const ty=f.face>0?Math.PI/2:-Math.PI/2;r.grp.rotation.y+=(ty-r.grp.rotation.y)*Math.min(1,rdt*16);if(f.st==='walk'&&r.cur)r.cur.timeScale=Math.min(1.6,Math.abs(f.vx||0)/70)+.3});
  while(V.ball.length<pr.length){const m=new THREE.Mesh(ballG,ballM);const l=new THREE.PointLight(0xffa040,6,4);m.add(l);scene.add(m);V.ball.push(m)}
  V.ball.forEach((m,i)=>{const p=pr[i];m.visible=!!p;if(p)m.position.set((p.x-L/2)/UNIT,p.h/UNIT,.05)});
  {const a=dust.geometry.attributes.position;for(let i=0;i<N;i++){a.array[i*3+1]+=rdt*.3;a.array[i*3]+=Math.sin(t*.5+i)*rdt*.05;if(a.array[i*3+1]>3.6)a.array[i*3+1]=0}a.needsUpdate=true}
  V.flick.forEach((l,i)=>{l.intensity=8+Math.sin(t*9+i*2)*1.6+Math.sin(t*23+i)*.8});
  const asp=innerWidth/innerHeight,fov=cam.fov*Math.PI/180,wUnits=L/UNIT*.8,dist=Math.max(wUnits/(2*Math.tan(fov/2)*asp),3.6/(2*Math.tan(fov/2)))/(1+zoom*1.5);
  const mid=((P.x+E.x)/2-L/2)/UNIT*.35;cam.position.set(mid+off[0]*.004,1.55+off[1]*.004+ (asp<1?.55:0),dist);cam.lookAt(mid*.8,.95-(asp<1?.05:0),0);cam.rotation.z+=off[2];
  for(let i=fxl.length-1;i>=0;i--){const f=fxl[i];f.t+=rdt;if(f.t<0)continue;f.m.visible=true;const k=Math.min(1,f.t/f.dur);f.fn(k,f.m);if(k>=1){scene.remove(f.m);fxl.splice(i,1)}}
  G.render()};
 // ---- combat VFX
 const fxl=[],cres=(()=>{const sh=new THREE.Shape();for(let i=0;i<=16;i++){const a=-1.25+i/16*2.5;sh[i?'lineTo':'moveTo'](Math.cos(a),Math.sin(a))}for(let i=16;i>=0;i--){const a=-1.25+i/16*2.5,r=1-.5*Math.cos(a*1.25);sh.lineTo(Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(sh)})();
 const starG=(()=>{const sh=new THREE.Shape();for(let i=0;i<16;i++){const a=i/16*6.283,r=i%2?.22:(i%4===0?1:.7);sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(sh)})();
 const ringG2=new THREE.RingGeometry(.86,1,48).rotateX(-Math.PI/2),shardG=new THREE.BoxGeometry(.05,.05,.16);
 const addM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 const spawn=(m,dur,fn,delay=0)=>{m.visible=!delay;scene.add(m);fxl.push({m,t:-delay,dur,fn})};
 V.fx=(kind,lx,ly,face,L,col=0xffd9a0)=>{const X=(lx-L/2)/UNIT,Y=ly/UNIT;
  if(kind==='slash'){const back=new THREE.Mesh(cres,new THREE.MeshBasicMaterial({color:0x1a0a14,transparent:true,depthWrite:false,side:THREE.DoubleSide})),m=new THREE.Mesh(cres,addM(0xfff0d0));[back,m].forEach((o,i)=>{o.position.set(X+face*.55,Y+.75,.45+i*.01);spawn(o,.2,(k,o2)=>{const s=(.6+k*.55)*(i?1:1.08);o2.scale.set(s*face,s*.95,1);o2.rotation.z=(-.9+k*1.5)*-face;o2.material.opacity=(1-k)*(i?.95:.6)},.09)})}
  else if(kind==='spin'){const m=new THREE.Mesh(ringG2,addM(0xffc680));m.position.set(X,.06,0);spawn(m,.32,(k,o)=>{o.scale.setScalar(.5+k*1.7);o.material.opacity=(1-k)*.9},.1);const m2=new THREE.Mesh(cres,addM(0xfff0d0));m2.position.set(X+face*.5,Y+.4,.4);m2.rotation.z=1.57;spawn(m2,.22,(k,o)=>{const s=.7+k*.5;o.scale.set(s*2,s*.8,1);o.material.opacity=(1-k)*.9},.1)}
  else{const c=kind==='block'?0x8fd0ff:col,st=new THREE.Mesh(starG,addM(c));st.position.set(X,Y,.6);st.rotation.z=Math.random()*6;spawn(st,.16,(k,o)=>{const s=(.25+Math.pow(k,.5)*1.05)*(kind==='block'?.7:1);o.scale.setScalar(s);o.material.opacity=(1-k*k)});
   const co=new THREE.Mesh(new THREE.CircleGeometry(.22,16),addM(0xffffff));co.position.set(X,Y,.62);spawn(co,.1,(k,o)=>{o.scale.setScalar(1+k*1.2);o.material.opacity=1-k});
   const rg=new THREE.Mesh(ringG2,addM(c));rg.position.set(X,.05,0);spawn(rg,.35,(k,o)=>{o.scale.setScalar(.3+k*1.5);o.material.opacity=(1-k)*.7});
   for(let i=0;i<8;i++){const sh=new THREE.Mesh(shardG,addM(0xffe6b0)),a=(Math.random()-.5)*2.4+(face>0?0:Math.PI),sp=2.5+Math.random()*3;const vx=Math.cos(a)*sp,vy=Math.abs(Math.sin(a))*sp*.8+1.5;spawn(sh,.45,(k,o)=>{const t=k*.45;o.position.set(X+vx*t,Y+vy*t-5*t*t,.5);o.rotation.z=Math.atan2(vy-10*t,vx);o.material.opacity=1-k})}}};
 V.proj=(lx,ly,L)=>{const v=new THREE.Vector3((lx-L/2)/UNIT,ly/UNIT,0).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 return V}
