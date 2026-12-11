// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// 3D side view for Ember Fist. Characters and dungeon props: KayKit (CC0), see assets/*/LICENSE-*.txt. three.js is MIT.
import {stage as mkStage,THREE} from '../shared/gl.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
const OUT=new THREE.MeshBasicMaterial({color:0x0b0610,side:THREE.BackSide});OUT.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=normalize(objectNormal)*0.022;')};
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
 const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffd9a0,size:.035,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(dust);
 V.setStage=i=>{const S=STG[i];if(V.stageGrp)scene.remove(V.stageGrp);const g=new THREE.Group();V.stageGrp=g;V.flick=[];
  for(let x=-3;x<=3;x++)for(let z=-1;z<=2;z++)g.add(prop('floor_tile_large',x*2.2,-.05,z*2.2-.2,.55));
  for(let x=-4;x<=4;x++){g.add(prop('wall',x*2.2,0,-1.9));g.add(prop('wall',x*2.2,2.2,-1.9))}
  for(const x of[-4.4,0,4.4])g.add(prop('pillar_decorated',x,0,-1.4,.55));
  for(const [x,n] of[[-2.2,'banner_red'],[2.2,'banner_blue'],[-6.6,'banner_blue'],[6.6,'banner_red']])g.add(prop(n,x,.55,-1.33,.5));
  for(const x of[-1.1,1.1,-3.3,3.3]){const t=prop('torch_mounted',x,1.3,-1.4,.6);g.add(t);const l=new THREE.PointLight(S.torch,9,6,1.6);l.position.set(x,1.7,-1.0);l.castShadow=false;g.add(l);V.flick.push(l)}
  g.add(prop('barrel_small',-3.2,0,-.95,.6),prop('crates_stacked',3.5,0,-.9,.45));
  scene.add(g);scene.background=new THREE.Color(S.bg);scene.fog=new THREE.Fog(S.fog,9,26);hemi.color.set(S.amb);key.color.set(S.key)};
 const mkRig=async(name)=>{const gl=await get('../assets/chars/'+name+'.glb'),root=SU.clone(gl.scene),hide=HIDE[name]||[];
  root.traverse(o=>{if(hide.includes(o.name))o.visible=false;if(o.isMesh||o.isSkinnedMesh){o.castShadow=true;o.frustumCulled=false}});
  const outs=[];root.traverse(o=>{if(o.isSkinnedMesh&&o.visible){const m=new THREE.SkinnedMesh(o.geometry,OUT);m.bind(o.skeleton,o.bindMatrix);m.frustumCulled=false;outs.push([o.parent,m])}});outs.forEach(([p,m])=>p.add(m));
  const box=new THREE.Box3().setFromObject(root);const k=CH/ (name.startsWith('Skeleton')?1.9:2.0);root.scale.setScalar(k);
  const grp=new THREE.Group();grp.add(root);scene.add(grp);
  const mixer=new THREE.AnimationMixer(root),act={};for(const c of gl.animations)act[c.name]=mixer.clipAction(c);
  return{grp,root,mixer,act,cur:null,key:'',name,gl}};
 V.setFighters=async(a,b)=>{for(const r of V.rigs){scene.remove(r.grp)}V.rigs=[await mkRig(a),await mkRig(b)]};
 function play(r,st,at){const key=st+(at?at.type:'');if(r.key===key)return;r.key=key;const nm=CLIP[st]||'Idle',nx=r.act[nm]||r.act.Idle;if(!nx)return;nx.reset();nx.enabled=true;
  if(ONCE.has(st)){nx.setLoop(THREE.LoopOnce,1);nx.clampWhenFinished=true;const T=TOTAL[st];nx.timeScale=T?nx.getClip().duration/T:1}else{nx.setLoop(THREE.LoopRepeat,Infinity);nx.timeScale=1}
  nx.play();if(r.cur&&r.cur!==nx)r.cur.crossFadeTo(nx,.08,false);r.cur=nx}
 const ballG=new THREE.SphereGeometry(.16,16,12),ballM=new THREE.MeshBasicMaterial({color:0xfff0b0});
 V.frame=(rdt,dt,P,E,pr,L,off,zoom,t)=>{
  [P,E].forEach((f,i)=>{const r=V.rigs[i];if(!r)return;play(r,f.st==='win'?'win':f.st,f.at);r.mixer.update(dt);
   r.grp.position.set((f.x-L/2)/UNIT,f.y/UNIT,0);const ty=f.face>0?Math.PI/2:-Math.PI/2;r.grp.rotation.y+=(ty-r.grp.rotation.y)*Math.min(1,rdt*16);if(f.st==='walk'&&r.cur)r.cur.timeScale=Math.min(1.6,Math.abs(f.vx||0)/70)+.3});
  while(V.ball.length<pr.length){const m=new THREE.Mesh(ballG,ballM);const l=new THREE.PointLight(0xffa040,6,4);m.add(l);scene.add(m);V.ball.push(m)}
  V.ball.forEach((m,i)=>{const p=pr[i];m.visible=!!p;if(p)m.position.set((p.x-L/2)/UNIT,p.h/UNIT,.05)});
  {const a=dust.geometry.attributes.position;for(let i=0;i<N;i++){a.array[i*3+1]+=rdt*.12;a.array[i*3]+=Math.sin(t*.5+i)*rdt*.05;if(a.array[i*3+1]>3.6)a.array[i*3+1]=0}a.needsUpdate=true}
  V.flick.forEach((l,i)=>{l.intensity=8+Math.sin(t*9+i*2)*1.6+Math.sin(t*23+i)*.8});
  const asp=innerWidth/innerHeight,fov=cam.fov*Math.PI/180,wUnits=L/UNIT*.8,dist=Math.max(wUnits/(2*Math.tan(fov/2)*asp),3.6/(2*Math.tan(fov/2)))/(1+zoom*1.5);
  const mid=((P.x+E.x)/2-L/2)/UNIT*.35;cam.position.set(mid+off[0]*.004,1.55+off[1]*.004+ (asp<1?.55:0),dist);cam.lookAt(mid*.8,.95-(asp<1?.05:0),0);cam.rotation.z+=off[2];
  G.render()};
 V.proj=(lx,ly,L)=>{const v=new THREE.Vector3((lx-L/2)/UNIT,ly/UNIT,0).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 return V}
