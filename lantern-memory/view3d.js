// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// 3D night scene for Lantern Memory: paper lanterns, lake, moon, fireflies. three.js is MIT.
import {stage,THREE} from '../shared/gl.js';
export function create(canvas,cols){
 const G=stage(canvas,{bloom:.75,thr:.55,rad:.8,exposure:1.0}),{scene,cam}=G;
 cam.position.set(0,0,12);cam.fov=35;cam.updateProjectionMatrix();
 const sk=document.createElement('canvas');sk.width=4;sk.height=256;{const g=sk.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);[[0,'#05061a'],[.5,'#1a1245'],[.82,'#4a2358'],[1,'#a04a5a']].forEach(([o,c])=>gr.addColorStop(o,c));g.fillStyle=gr;g.fillRect(0,0,4,256)}
 const skyT=new THREE.CanvasTexture(sk);skyT.colorSpace=THREE.SRGBColorSpace;
 const sky=new THREE.Mesh(new THREE.PlaneGeometry(200,120),new THREE.MeshBasicMaterial({map:skyT,fog:false,depthWrite:false}));sky.position.z=-60;scene.add(sky);
 scene.fog=new THREE.Fog(0x1a1245,18,70);
 scene.add(new THREE.HemisphereLight(0x8a7cff,0x2a1030,.5));
 // moon
 const mc=document.createElement('canvas');mc.width=mc.height=128;{const g=mc.getContext('2d'),r=g.createRadialGradient(64,64,10,64,64,64);r.addColorStop(0,'#fff8e0');r.addColorStop(.35,'#ffeab8');r.addColorStop(.38,'#ffeab855');r.addColorStop(1,'#ffeab800');g.fillStyle=r;g.fillRect(0,0,128,128)}
 const moon=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(mc),fog:false,blending:THREE.AdditiveBlending,depthWrite:false}));moon.material.opacity=.7;moon.material.transparent=true;moon.scale.set(9,9,1);moon.position.set(7,9,-50);scene.add(moon);
 // hills
 [[-40,0x1b1240,-4,16],[-30,0x140d33,-6,12],[-22,0x0d0826,-8,8]].forEach(([z,c,y,h],k)=>{const s=new THREE.Shape();s.moveTo(-80,-20);for(let x=-80;x<=80;x+=4)s.lineTo(x,y+Math.sin(x*.07+k*2)*h*.35+Math.sin(x*.19+k)*h*.15+h*.5);s.lineTo(80,-20);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:c}));m.position.z=z;scene.add(m)});
 // lake
 const lake=new THREE.Mesh(new THREE.PlaneGeometry(120,80),new THREE.MeshStandardMaterial({color:0x1a1a4a,roughness:.12,metalness:.85,emissive:0x0a0a30,emissiveIntensity:.8}));lake.rotation.x=-Math.PI/2;lake.position.set(0,-3.4,-20);scene.add(lake);
 // stars
 const N=220,sp=new Float32Array(N*3);for(let i=0;i<N;i++){sp[i*3]=(Math.random()-.5)*110;sp[i*3+1]=Math.random()*40-4;sp[i*3+2]=-55}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
 const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffeed0,size:.28,transparent:true,opacity:.9,fog:false,depthWrite:false}));scene.add(stars);
 // fireflies
 const F=70,fp=new Float32Array(F*3),fs=[];for(let i=0;i<F;i++){fs.push([Math.random()*6,.2+Math.random()*.5,Math.random()*6]);fp[i*3]=(Math.random()-.5)*26;fp[i*3+1]=(Math.random()-.5)*22;fp[i*3+2]=-6+Math.random()*10}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));
 const ff=new THREE.Points(fg,new THREE.PointsMaterial({color:0xffe9a0,size:.16,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(ff);
 // lanterns
 const prof=[];for(let i=0;i<=24;i++){const t=i/24,a=t*Math.PI;prof.push(new THREE.Vector2(Math.sin(a)*.34*(1+.12*Math.sin(a*3)),-Math.cos(a)*.5))}
 const bodyG=new THREE.LatheGeometry(prof,28),capG=new THREE.CylinderGeometry(.2,.22,.1,20),ribG=new THREE.TorusGeometry(.3,.012,6,28);
 const lan=cols.map(c=>{const col=new THREE.Color(c),g=new THREE.Group(),piv=new THREE.Group();
  const body=new THREE.Mesh(bodyG,new THREE.MeshStandardMaterial({color:col.clone().multiplyScalar(.55),emissive:col,emissiveIntensity:.2,roughness:.7,side:THREE.DoubleSide}));
  const capM=new THREE.MeshStandardMaterial({color:0x2b1030,roughness:.6}),top=new THREE.Mesh(capG,capM),bot=new THREE.Mesh(capG,capM);top.position.y=.52;bot.position.y=-.52;
  const rg=new THREE.Group();for(let k=0;k<5;k++){const r=new THREE.Mesh(ribG,capM);r.scale.set(Math.abs(Math.cos(k*.63))*.95+.12,1,1);r.rotation.y=k*.63;r.rotation.x=Math.PI/2;r.rotation.order='YXZ';rg.add(r)}
  const tas=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.3,6),new THREE.MeshBasicMaterial({color:0xffd9a0}));tas.position.y=-.72;
  const bead=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),new THREE.MeshBasicMaterial({color:0xffd9a0}));bead.position.y=-.9;
  const str=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,30,4),new THREE.MeshBasicMaterial({color:0x8a7cff,transparent:true,opacity:.5}));
  const lt=new THREE.PointLight(col,0,9,1.6);
  g.add(body,top,bot,rg,tas,bead,lt);piv.add(g);scene.add(piv,str);return{piv,g,body,lt,col,str}});
 const gc=document.createElement('canvas');gc.width=gc.height=64;{const g=gc.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)}
 const gt=new THREE.CanvasTexture(gc);const refl=cols.map(c=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:c,blending:THREE.AdditiveBlending,transparent:true,opacity:0,depthWrite:false}));m.scale.set(3.4,1,1);scene.add(m);return m});
 const V={G};const k=()=>2*Math.tan(cam.fov*Math.PI/360)*12/innerHeight;
 V.frame=(T,glow,P,off)=>{const kk=k(),w=innerWidth,h=innerHeight;
  lan.forEach((l,i)=>{const p=P[i],s=p.s*kk*1.25;l.piv.position.set((p.x-w/2)*kk,-(p.y-h/2)*kk,0);l.piv.scale.setScalar(s);l.piv.rotation.z=-p.sw;l.str.position.set(l.piv.position.x,l.piv.position.y+15.5*s*.0+15+.45*s,0);
   const g=glow[i];l.body.material.emissiveIntensity=.25+g*3.2;l.lt.intensity=(.6+g*14)*s*s*.6;l.g.position.y=0;const r=refl[i];r.position.set(l.piv.position.x,-2.9-(Math.sin(T*2+i)*.04),0);r.material.opacity=Math.min(1,.12+g*.9)});
  const a=ff.geometry.attributes.position;for(let i=0;i<F;i++){a.array[i*3+1]+=Math.sin(T*fs[i][1]+fs[i][0])*.004;a.array[i*3]+=Math.cos(T*fs[i][1]*.7+fs[i][2])*.004}a.needsUpdate=true;
  ff.material.opacity=.55+.3*Math.sin(T*2);stars.material.opacity=.7+.25*Math.sin(T*1.3);
  cam.position.x=off[0]*kk;cam.position.y=-off[1]*kk;G.render()};
 V.proj=null;return V}
