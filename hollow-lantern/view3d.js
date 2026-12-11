// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// 3D world for Hollow Lantern: tile terrain, instanced trees and grass, water, KayKit characters (CC0). three.js is MIT.
import {stage,THREE} from '../shared/gl.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const HIDE={Rogue:['Knife_Offhand','1H_Crossbow','2H_Crossbow','Throwable'],Mage:['Spellbook','Spellbook_open','2H_Staff'],Skeleton_Warrior:[],Skeleton_Minion:[],Skeleton_Mage:[]};
const FLOOR={0:[0x58ad4c,0],1:[0x3f8a3f,0],8:[0x58ad4c,0],2:[0x1c4f8f,-.32],9:[0x1c4f8f,-.32],4:[0xd9b57a,.01],5:[0x9a9db0,.08],10:[0x9a9db0,.08],11:[0x9a9db0,.08],3:[0x74778f,1.5],12:[0xb04a3a,1],6:[0x7a4a24,1.4],7:[0x2b2d45,1.4]};
export async function create(canvas,{T,MW,MH,hash}){
 const G=stage(canvas,{bloom:.34,thr:.8,rad:.7,exposure:1.0}),{scene,cam,r}=G;
 const FOG=0xc4e6ee;scene.fog=new THREE.Fog(FOG,13,34);
 {const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'#5fb4ee');q.addColorStop(.55,'#a9dcf2');q.addColorStop(1,'#f4edc9');g.fillStyle=q;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t}
 const GR=(()=>{const d=new Uint8Array([70,70,70,255,150,150,150,255,215,215,215,255,255,255,255,255]);const t=new THREE.DataTexture(d,4,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
 const TM=o=>{const{roughness,metalness,flatShading,envMapIntensity,...r}=o;return new THREE.MeshToonMaterial({gradientMap:GR,...r})};
 const hull=(geo,inst,col,w,swayArgs)=>{const m=new THREE.MeshBasicMaterial({color:col,side:THREE.BackSide});if(swayArgs)sway(m,...swayArgs);const o=m.onBeforeCompile;m.onBeforeCompile=sh=>{o&&o(sh);sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normalize(normal)*'+w+';')};const h=new THREE.InstancedMesh(geo,m,inst.count);h.instanceMatrix=inst.instanceMatrix;return h};
 scene.add(new THREE.HemisphereLight(0xdff2ff,0x86b86a,1.25));
 const sun=new THREE.DirectionalLight(0xfff0cf,2.9);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});sun.shadow.bias=-.0006;sun.shadow.radius=3;scene.add(sun,sun.target);
 const lamp=new THREE.PointLight(0xffc27a,3,7,1.6);scene.add(lamp);
 const U={t:{value:0},p:{value:new THREE.Vector3(0,0,0)}};
 const sway=(mat,amp,f,bend)=>{mat.onBeforeCompile=sh=>{sh.uniforms.uT=U.t;sh.uniforms.uP=U.p;sh.vertexShader='uniform float uT;uniform vec3 uP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.4;'+(bend?'vec2 bd=instanceMatrix[3].xz-uP.xz;float bl=length(bd)+.001;float bp=smoothstep(1.3,.1,bl);transformed.xz+=bd/bl*bp*.55*max(position.y,0.)*3.;transformed.y*=1.-bp*.45;':'')+'transformed.x+=sin(uT*'+f+'+ph)*'+amp+'*max(position.y,0.);transformed.z+=cos(uT*'+(f*.8)+'+ph)*'+amp*.6+'*max(position.y,0.);')}};
 // grain texture for stone/ground
 const gc=document.createElement('canvas');gc.width=gc.height=64;{const g=gc.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,64,64);for(let i=0;i<260;i++){g.fillStyle='rgba(0,0,0,'+Math.random()*.09+')';g.fillRect(Math.random()*64,Math.random()*64,1+Math.random()*3,1+Math.random()*3)}g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;g.strokeRect(0,0,64,64)}
 const grain=new THREE.CanvasTexture(gc);grain.colorSpace=THREE.SRGBColorSpace;
 const M=[];for(let j=0;j<MH;j++)M.push(Array(MW).fill(0));
 const built=[],add=(...o)=>o.forEach(x=>{scene.add(x);built.push(x)});
 const V={G,M};let ground,water,props,trees,canopy,bushes,doorsG=new Map();
 const D=new THREE.Object3D(),C=new THREE.Color();
 function tileCol(id,i,j){const [c]=FLOOR[id]||FLOOR[0],h=hash(i,j);C.set(c);if(id===0||id===1||id===8)C.offsetHSL(0,0,(h-.5)*.07);else if(id===3||id===5||id===10||id===11)C.offsetHSL(0,0,((i+j)%2?.02:-.02)+(h-.5)*.04);return C}
 function put(inst,k,x,y,z,sx,sy,sz,col){D.position.set(x,y,z);D.scale.set(sx,sy,sz);D.rotation.set(0,0,0);D.updateMatrix();inst.setMatrixAt(k,D.matrix);if(col)inst.setColorAt(k,col)}
 V.build=m=>{built.splice(0).forEach(o=>scene.remove(o));for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)M[j][i]=m[j][i];
  ground=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),TM({map:grain,roughness:.9}),MW*MH);ground.receiveShadow=true;ground.castShadow=true;add(ground);
  for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)V.setTile(i,j,m[j][i],true);ground.instanceMatrix.needsUpdate=true;ground.instanceColor.needsUpdate=true;
  // water shimmer
  const wp=[];for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)if(m[j][i]===2||m[j][i]===9)wp.push([i,j]);
  const wm=new THREE.MeshStandardMaterial({color:0x2f86d8,roughness:.1,metalness:.25,transparent:true,opacity:.82,emissive:0x0a2a5a,emissiveIntensity:.6});
  wm.onBeforeCompile=sh=>{sh.uniforms.uT=U.t;sh.vertexShader='varying vec3 vWP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');sh.fragmentShader='uniform float uT;varying vec3 vWP;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat s=sin(vWP.x*5.+uT*1.6+sin(vWP.z*3.+uT)*1.3)*sin(vWP.z*4.5-uT*1.3+sin(vWP.x*2.)*1.5);diffuseColor.rgb+=vec3(.25,.38,.5)*smoothstep(.62,.95,s);')};
  water=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),wm,Math.max(1,wp.length));wp.forEach(([i,j],k)=>put(water,k,i+.5,-.14,j+.5,1,1,1));add(water);
  // trees (trunk + 3 stacked cones), bushes, grass tufts, flowers
  const tl=[],bl=[],gl=[],fl=[];for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const id=m[j][i];if(id===1)tl.push([i,j]);else if(id===8)bl.push([i,j]);else if(id===0){for(let q=0;q<3;q++)gl.push([i+.1+hash(i,j,20+q)*.8,j+.1+hash(i,j,30+q)*.8,hash(i,j,40+q)]);if(hash(i,j,3)>.88)fl.push([i+.2+hash(i,j,5)*.6,j+.2+hash(i,j,6)*.6,hash(i,j,7)])}}
  trees=new THREE.InstancedMesh(new THREE.CylinderGeometry(.09,.13,.7,6).translate(0,.35,0),TM({color:0x6b4423,roughness:1}),tl.length);trees.castShadow=true;
  const cg=mergeGeometries([new THREE.ConeGeometry(.55,.7,7).translate(0,.85,0),new THREE.ConeGeometry(.45,.65,7).translate(0,1.25,0),new THREE.ConeGeometry(.32,.6,7).translate(0,1.6,0)]);
  const cm=TM({color:0xffffff,roughness:.85,flatShading:true});sway(cm,.05,1.3);
  canopy=new THREE.InstancedMesh(cg,cm,tl.length);canopy.castShadow=true;
  tl.forEach(([i,j],k)=>{const h=hash(i,j,11),s=.85+h*.4;put(trees,k,i+.5,0,j+.5,s,s,s);C.set(h<.33?0x2f8a44:h<.66?0x2a7c3d:0x35964c);put(canopy,k,i+.5,0,j+.5,s,s,s,C)});add(trees,canopy);{const tg=trees.geometry,cg2=canopy.geometry;add(hull(tg,trees,0x1d3a22,.035),hull(cg2,canopy,0x1d3a22,.05,[.05,1.3]))}
  bushes=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.36,1).translate(0,.3,0),TM({color:0x2f8f45,roughness:.8,flatShading:true}),Math.max(1,bl.length));bushes.castShadow=true;bl.forEach(([i,j],k)=>{const s=.9+hash(i,j,2)*.3;put(bushes,k,i+.5,0,j+.5,s,s*.85,s)});add(bushes);V.bushList=bl;add(hull(bushes.geometry,bushes,0x1d3a22,.035));
  const gm=TM({color:0x6fcf5e,roughness:1,flatShading:true});sway(gm,.25,2.2,true);
  const gI=new THREE.InstancedMesh(new THREE.ConeGeometry(.045,.3,4).translate(0,.15,0),gm,gl.length);gl.forEach(([x,z,h],k)=>{put(gI,k,x,0,z,1,.7+h*.8,1)});add(gI);
  const fI=new THREE.InstancedMesh(new THREE.SphereGeometry(.06,6,5).translate(0,.2,0),TM({color:0xffffff,roughness:.6,emissive:0x333333}),Math.max(1,fl.length));fl.forEach(([x,z,h],k)=>{C.set(h<.33?0xffe14d:h<.66?0xff8fb8:0xffffff);put(fI,k,x,0,z,1,1,1,C)});add(fI);
  // props: column / block / door lock / gate glyph
  const pl=[];for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const id=m[j][i];if(id===10||id===11)pl.push([i,j,id])}
  props=new THREE.Group();pl.forEach(([i,j,id])=>{const mm=TM({color:0xc9ccdb,roughness:.7}),o=new THREE.Mesh(id===11?new THREE.CylinderGeometry(.28,.32,1.1,10):new THREE.BoxGeometry(.8,.55,.8),mm);o.position.set(i+.5,id===11?.63:.36,j+.5);o.castShadow=o.receiveShadow=true;props.add(o)});add(props);
  V.decor(m)};
 V.setTile=(i,j,id,init)=>{const [c,top]=FLOOR[id]||FLOOR[0];const H=top+1.5;put(ground,j*MW+i,i+.5,top-H/2,j+.5,1,H,1,tileCol(id,i,j));if(id===5||id===10||id===11)ground.setColorAt(j*MW+i,tileCol(5,i,j));M[j][i]=id;
  if(!init){ground.instanceMatrix.needsUpdate=true;ground.instanceColor.needsUpdate=true;if(V.refreshDecor)V.refreshDecor(i,j,id)}};
 // decorations: door lock, gate glyph glow, bridge planks
 V.decor=m=>{const gm=new THREE.Group();add(gm);const dec=new Map();
  const lockM=TM({color:0xffcf4a,emissive:0xaa7a10,emissiveIntensity:.6,roughness:.3,metalness:.6}),glyph=new THREE.MeshBasicMaterial({color:0x9a7bff}),wood=TM({color:0xa8743c,roughness:.9});
  const addD=(i,j,id)=>{const k=i+','+j;if(dec.has(k)){gm.remove(dec.get(k));dec.delete(k)}let o=null;
   if(id===6){o=new THREE.Mesh(new THREE.BoxGeometry(.3,.28,.12),lockM);o.position.set(i+.5,.7,j+1.02)}
   else if(id===7){o=new THREE.Group();const q=new THREE.Mesh(new THREE.OctahedronGeometry(.28),glyph);q.position.set(i+.5,.75,j+1.03);q.scale.z=.3;const l=new THREE.PointLight(0x9a7bff,2.5,4);l.position.set(i+.5,.8,j+1.5);o.add(q,l)}
   else if(id===9){o=new THREE.Mesh(new THREE.BoxGeometry(.86,.08,1),wood);o.position.set(i+.5,-.04,j+.5);o.castShadow=o.receiveShadow=true}
   if(o){gm.add(o);dec.set(k,o)}};
  for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)addD(i,j,m[j][i]);V.refreshDecor=addD};
 // characters
 const ld=new GLTFLoader(),cache={},get=async n=>cache[n]||(cache[n]=await ld.loadAsync('../assets/chars/'+n+'.glb'));
 V.load=async()=>{for(const n of['Rogue','Mage','Skeleton_Warrior','Skeleton_Minion'])await get(n)};
 const OUT=new THREE.MeshBasicMaterial({color:0x0b0610,side:THREE.BackSide});OUT.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=normalize(objectNormal)*0.02;')};
 function rig(n,scale){const gl=cache[n],root=SU.clone(gl.scene),hide=HIDE[n]||[],outs=[],mats=[];
  root.traverse(o=>{if(hide.includes(o.name))o.visible=false;if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.material=o.material.clone();mats.push(o.material)}});
  root.traverse(o=>{if(o.isSkinnedMesh&&o.visible){const q=new THREE.SkinnedMesh(o.geometry,OUT);q.bind(o.skeleton,o.bindMatrix);q.frustumCulled=false;outs.push([o.parent,q])}});outs.forEach(([p,q])=>p.add(q));
  root.scale.setScalar(scale);const g=new THREE.Group();g.add(root);scene.add(g);const mixer=new THREE.AnimationMixer(root),act={};for(const c of gl.animations)act[c.name]=mixer.clipAction(c);
  return{g,root,mixer,act,mats,cur:null,key:''}}
 const play=(R,name,once,speed=1)=>{if(R.key===name)return;R.key=name;const a=R.act[name]||R.act.Idle;a.reset();a.enabled=true;a.timeScale=speed;if(once){a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true}else a.setLoop(THREE.LoopRepeat,Infinity);a.play();if(R.cur&&R.cur!==a)R.cur.crossFadeTo(a,.12,false);R.cur=a};
 const flash=(R,v)=>R.mats.forEach(m=>{if(m.emissive){m.emissive.setRGB(v,v*.1,v*.1);m.emissiveIntensity=1}});
 // slime / bat / items
 const slimeG=new THREE.SphereGeometry(.34,24,16).translate(0,.32,0),eyeG=new THREE.SphereGeometry(.05,8,6);
 const mkSlime=()=>{const g=new THREE.Group(),b=new THREE.Mesh(slimeG,new THREE.MeshPhysicalMaterial({color:0x58e08a,roughness:.1,clearcoat:1,transmission:.0,emissive:0x2a9a4a,emissiveIntensity:.4}));b.castShadow=true;const e1=new THREE.Mesh(eyeG,new THREE.MeshBasicMaterial({color:0x143a22})),e2=e1.clone();e1.position.set(-.12,.4,.3);e2.position.set(.12,.4,.3);g.add(b,e1,e2);scene.add(g);return{g,b,mats:[b.material]}};
 const wingG=new THREE.PlaneGeometry(.4,.22).translate(.2,0,0),batM=TM({color:0x3a2a55,side:THREE.DoubleSide,roughness:.8,emissive:0x110820});
 const mkBat=()=>{const g=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),batM.clone()),w1=new THREE.Mesh(wingG,batM),w2=new THREE.Mesh(wingG,batM);w2.scale.x=-1;const e=new THREE.Mesh(eyeG,new THREE.MeshBasicMaterial({color:0xff4a4a}));e.position.set(0,.03,.12);g.add(b,w1,w2,e);scene.add(g);return{g,w1,w2,b,mats:[b.material]}};
 const heartS=new THREE.Shape();heartS.moveTo(0,-.12);heartS.bezierCurveTo(-.25,.05,-.12,.25,0,.12);heartS.bezierCurveTo(.12,.25,.25,.05,0,-.12);
 const heartG=new THREE.ExtrudeGeometry(heartS,{depth:.06,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}).center();
 const mkItem=p=>{let m;if(p.t==='shard')m=new THREE.Mesh(new THREE.OctahedronGeometry(.2),TM({color:p.col,emissive:p.col,emissiveIntensity:2,roughness:.2}));else if(p.t==='heart')m=new THREE.Mesh(heartG,TM({color:0xff4f6a,emissive:0xff2a4a,emissiveIntensity:.8,roughness:.3}));else m=new THREE.Mesh(new THREE.SphereGeometry(.14,12,8),TM({color:0xffcf4a,emissive:0xaa7a10,emissiveIntensity:1,metalness:.6,roughness:.3}));scene.add(m);return m};
 const arrowG=new THREE.BoxGeometry(.04,.04,.4),arrowM=TM({color:0xe8e2d0,emissive:0xff6b6b,emissiveIntensity:.5});
 const ringM=new THREE.MeshBasicMaterial({color:0xff9a7a,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});const ring=new THREE.Mesh(new THREE.RingGeometry(.92,1,48).rotateX(-Math.PI/2),ringM);ring.visible=false;scene.add(ring);
 const lineM=new THREE.Mesh(new THREE.PlaneGeometry(.5,1).rotateX(-Math.PI/2).translate(0,0,-.5),new THREE.MeshBasicMaterial({color:0xff5a46,transparent:true,opacity:.35,depthWrite:false}));lineM.visible=false;scene.add(lineM);
 // chest
 const chestG=new THREE.Group();{const bm=TM({color:0x8a5a2b,roughness:.8}),gm=TM({color:0xffcf4a,metalness:.6,roughness:.3,emissive:0x664400,emissiveIntensity:.4});const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.4,.5),bm);b.position.y=.2;const lid=new THREE.Group();lid.position.set(0,.4,-.25);const l=new THREE.Mesh(new THREE.BoxGeometry(.8,.18,.5),bm);l.position.set(0,.09,.25);const k=new THREE.Mesh(new THREE.BoxGeometry(.1,.14,.04),gm);k.position.set(0,.03,.5);lid.add(l,k);chestG.add(b,lid);b.castShadow=l.castShadow=true;chestG.userData.lid=lid;scene.add(chestG)}
 let hero,elder,mon=new Map(),items=new Map(),arrows=[],last=new Map();
 // ---- motion layer: dust, slash, motes, sparkles, dash trail
 const dust=[],sl=[];const dMat=()=>new THREE.MeshBasicMaterial({color:0xe9ddc0,transparent:true,depthWrite:false});
 const dG=new THREE.IcosahedronGeometry(.09,0),sprk=new THREE.OctahedronGeometry(.05,0);
 const puff=(x,z,n=1,col=0xe9ddc0)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(dG,dMat());m.material.color.setHex(col);m.position.set(x+(Math.random()-.5)*.2,.06,z+(Math.random()-.5)*.2);m.userData={vx:(Math.random()-.5)*.5,vy:.5+Math.random()*.5,vz:(Math.random()-.5)*.5,t:0,L:.35+Math.random()*.2,s:.8+Math.random()*.8};scene.add(m);dust.push(m)}};
 const cres=(()=>{const sh=new THREE.Shape();for(let i=0;i<=16;i++){const a=-1.3+i/16*2.6;sh[i?'lineTo':'moveTo'](Math.cos(a),Math.sin(a))}for(let i=16;i>=0;i--){const a=-1.3+i/16*2.6,r=1-.55*Math.cos(a*1.2);sh.lineTo(Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(sh).rotateX(-Math.PI/2)})();
 const slash=new THREE.Mesh(cres,new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));slash.visible=false;scene.add(slash);let slT=9,wasAtk=0,stepT=0,trail=[];
 const MN=70,mp=new Float32Array(MN*3),mg=new THREE.BufferGeometry();for(let i=0;i<MN;i++){mp[i*3]=Math.random()*20-10;mp[i*3+1]=.3+Math.random()*2.2;mp[i*3+2]=Math.random()*14-7}mg.setAttribute('position',new THREE.BufferAttribute(mp,3));
 const motes=new THREE.Points(mg,new THREE.PointsMaterial({color:0xfff0a0,size:.07,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(motes);
 V.init=()=>{[hero,elder].forEach(R=>R&&scene.remove(R.g));hero=rig('Rogue',.62);elder=rig('Mage',.6);play(elder,'Idle');for(const[,o] of mon)scene.remove(o.g);mon.clear();for(const[,o] of items)scene.remove(o);items.clear()};
 V.proj=(gx,gy)=>{const v=new THREE.Vector3(gx/T,0,gy/T).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 V.frame=({pl,en,pk,pr,boss,npc,chest,chestOpen,time,dt,touch,camT,w,h,shardCols})=>{
  U.t.value=time;const fov=36,asp=w/h;cam.fov=fov;cam.aspect=asp;const W=Math.max(9,(touch?13:10)*asp),D=W/(2*Math.tan(fov*Math.PI/360)*asp),pitch=.8;
  scene.fog.near=D*.9;scene.fog.far=D+20;cam.position.set(camT.x/T,D*Math.sin(pitch),camT.y/T+D*Math.cos(pitch));cam.lookAt(camT.x/T,0,camT.y/T);cam.updateProjectionMatrix();
  sun.position.set(pl.x/T-6,12,pl.y/T+5);sun.target.position.set(pl.x/T,0,pl.y/T);lamp.position.set(pl.x/T,1.3,pl.y/T);lamp.intensity=2.6+Math.sin(time*7)*.4;
  // hero
  const pk0=last.get('pl')||{x:pl.x,y:pl.y},mvv=Math.hypot(pl.x-pk0.x,pl.y-pk0.y)/Math.max(dt,.001);last.set('pl',{x:pl.x,y:pl.y});
  hero.g.position.set(pl.x/T,0,pl.y/T);const ty=Math.atan2(pl.fx,pl.fy);let dy=ty-hero.g.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy));hero.g.rotation.y+=dy*Math.min(1,dt*18);
  const inv=pl.inv>0&&((time*20|0)%2);hero.g.visible=!inv;
  if(pl.atk>0)play(hero,'1H_Melee_Attack_Slice_Horizontal',1,1.6);else if(pl.dash>0)play(hero,'Running_B',0,2.2);else if(mvv>25)play(hero,'Running_B',0,1.1);else play(hero,'Idle');
  hero.mixer.update(dt);
  { // anticipation, lean, squash and stretch on top of the clips
   const run=mvv>25&&!(pl.atk>0),k=Math.min(1,dt*14);hero.lean=(hero.lean||0)+((run?.16:0)-(hero.lean||0))*k;
   const bob=run?Math.abs(Math.sin(time*13))*.05:0;hero.g.position.y=bob;
   let sx=1,sy=1;if(pl.dash>0){sx=.85;sy=1.22}else if(pl.atk>0){const a=Math.min(1,pl.atk*3);sx=1+Math.sin(a*3.14)*.12;sy=1-Math.sin(a*3.14)*.1}else if(run){sy=1+Math.sin(time*26)*.03;sx=1-Math.sin(time*26)*.02}
   hero.sc=hero.sc||{x:1,y:1};hero.sc.x+=(sx-hero.sc.x)*Math.min(1,dt*20);hero.sc.y+=(sy-hero.sc.y)*Math.min(1,dt*20);hero.g.scale.set(hero.sc.x,hero.sc.y,hero.sc.x);hero.g.rotation.x=hero.lean;
   if(run){stepT-=dt;if(stepT<=0){stepT=.17;puff(pl.x/T,pl.y/T,2)}}
   if(pl.dash>0){puff(pl.x/T,pl.y/T,2,0xbfe4ff);trail.push({x:pl.x/T,z:pl.y/T,t:0})}
   if(pl.atk>0&&!wasAtk){slT=0;slash.position.set(pl.x/T+pl.fx*.55,.55,pl.y/T+pl.fy*.55);slash.rotation.y=Math.atan2(pl.fx,pl.fy)-1.57;slash.visible=true}wasAtk=pl.atk>0?1:0;
   if(slT<1){slT+=dt*4.5;const s=.55+slT*.9;slash.scale.set(s,1,s);slash.material.opacity=Math.max(0,1-slT);if(slT>=1)slash.visible=false}
   U.p.value.set(pl.x/T,0,pl.y/T);
   for(let i=dust.length-1;i>=0;i--){const m=dust[i],u=m.userData;u.t+=dt;const q=u.t/u.L;m.position.x+=u.vx*dt;m.position.y+=u.vy*dt*(1-q);m.position.z+=u.vz*dt;m.scale.setScalar(u.s*(1+q*1.5));m.material.opacity=.6*(1-q);if(q>=1){scene.remove(m);m.material.dispose();dust.splice(i,1)}}
   for(let i=trail.length-1;i>=0;i--){const g=trail[i];g.t+=dt;if(g.t>.18)trail.splice(i,1)}
   for(let i=0;i<MN;i++){const b=i*3;mp[b+1]+=dt*.12;mp[b]+=Math.sin(time*.7+i)*dt*.18;if(mp[b+1]>2.6)mp[b+1]=.3}
   motes.position.set(pl.x/T,0,pl.y/T);mg.attributes.position.needsUpdate=true;motes.material.opacity=.55+.3*Math.sin(time*2);}
  elder.g.position.set(npc.x/T,0,npc.y/T);elder.g.rotation.y=Math.atan2(pl.x-npc.x,pl.y-npc.y)*.5;elder.mixer.update(dt);
  // enemies
  const seen=new Set();
  for(const e of en){seen.add(e);let o=mon.get(e);if(!o){if(e.t==='slime')o=mkSlime();else if(e.t==='bat')o=mkBat();else{o=rig(e.t==='boss'?'Skeleton_Warrior':'Skeleton_Minion',e.t==='boss'?1.5:.6);if(e.t==='boss')o.mats.forEach(m=>m.color&&m.color.multiplyScalar(.55))}mon.set(e,o)}
   const fl=e.hf>0?1.4:0;o.mats&&flash(o,fl);
   if(e.t==='slime'){const s=1-(e.sq||0)*.5;o.g.position.set(e.x/T,0,e.y/T);o.g.scale.set(1+(e.sq||0)*.5,s,1+(e.sq||0)*.5);o.g.rotation.y=Math.atan2(pl.x-e.x,pl.y-e.y);o.g.position.y=Math.abs(Math.sin(time*5+e.x))*.05}
   else if(e.t==='bat'){const f=Math.sin(time*18+e.a)*.8;o.g.position.set(e.x/T,.9+Math.sin(time*3+e.a)*.15,e.y/T);o.w1.rotation.z=f;o.w2.rotation.z=-f;o.g.rotation.y=Math.atan2(e.vx||0,e.vy||1)}
   else{const p0=last.get(e)||{x:e.x,y:e.y},sp=Math.hypot(e.x-p0.x,e.y-p0.y)/Math.max(dt,.001);last.set(e,{x:e.x,y:e.y});o.g.position.set(e.x/T,0,e.y/T);
    const ty2=e.t==='boss'&&e.s==='dash'?Math.atan2(e.vx,e.vy):Math.atan2(pl.x-e.x,pl.y-e.y);let d2=ty2-o.g.rotation.y;d2=Math.atan2(Math.sin(d2),Math.cos(d2));o.g.rotation.y+=d2*Math.min(1,dt*10);
    if(e.t==='boss'){const tel=e.s==='charge'||e.s==='slam'||e.s==='summon';if(tel&&((time*14|0)%2))flash(o,.9);
     if(e.s==='slam'||e.s==='wave')play(o,'2H_Melee_Attack_Slice',1,1.2);else if(e.s==='dash')play(o,'Running_A',0,2);else if(sp>8)play(o,'Running_B',0,.9);else play(o,'Idle')}
    else play(o,sp>8?'Running_A':'Idle');o.mixer.update(dt)}}
  for(const[e,o] of mon)if(!seen.has(e)){scene.remove(o.g);mon.delete(e);last.delete(e)}
  if(boss&&boss.ring>=0){ring.visible=true;ring.position.set(boss.x/T,.08,boss.y/T);ring.scale.setScalar(boss.ring/T);ringM.opacity=.7*(1-boss.ring/150)}else ring.visible=false;
  if(boss&&boss.s==='charge'){lineM.visible=true;const dx=boss.tx-boss.x,dy2=boss.ty-boss.y,L=Math.hypot(dx,dy2)/T;lineM.position.set(boss.x/T,.07,boss.y/T);lineM.rotation.y=Math.atan2(dx,dy2)+Math.PI;lineM.scale.set(1,1,L);lineM.rotation.y=Math.atan2(dx,dy2)+Math.PI}else lineM.visible=false;
  // items
  const si=new Set();for(const p of pk){si.add(p);let o=items.get(p);if(!o){if(p.t==='shard')p.col=new THREE.Color(shardCols[p.i]);o=mkItem(p);items.set(p,o)}o.position.set(p.x/T,.55+Math.sin(time*4+p.x)*.1,p.y/T);o.rotation.y=time*2.4;o.scale.setScalar(1+Math.sin(time*6+p.x)*.06);if(Math.random()<dt*5){const sp=new THREE.Mesh(sprk,dMat());sp.material.color.setHex(0xfff4b0);sp.material.blending=THREE.AdditiveBlending;sp.position.set(p.x/T+(Math.random()-.5)*.4,.5+Math.random()*.4,p.y/T+(Math.random()-.5)*.4);sp.userData={vx:0,vy:.6,vz:0,t:0,L:.5,s:1.3};scene.add(sp);dust.push(sp)}}
  for(const[p,o] of items)if(!si.has(p)){scene.remove(o);items.delete(p)}
  // arrows
  while(arrows.length<pr.length){const a=new THREE.Mesh(arrowG,arrowM);scene.add(a);arrows.push(a)}arrows.forEach((a,i)=>{const p=pr[i];a.visible=!!p;if(p){a.position.set(p.x/T,.5,p.y/T);a.rotation.y=Math.atan2(p.vx,p.vy)}});
  // chest
  chestG.position.set(chest.x/T,0,chest.y/T);chestG.userData.lid.rotation.x=-(chestOpen?1.7:0);
  // bushes hidden when cut: handled by setTile (bushes swapped to grass)
  G.render()};
 V.cutBush=(i,j)=>{const k=V.bushList.findIndex(([a,b])=>a===i&&b===j);if(k<0)return;D.position.set(0,-9,0);D.scale.setScalar(.001);D.updateMatrix();bushes.setMatrixAt(k,D.matrix);bushes.instanceMatrix.needsUpdate=true};
 return V}
