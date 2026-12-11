// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
import {$,tone,store,loop} from '../shared/kit.js';
import {stage,THREE} from '../shared/gl.js';
import {ease} from '../shared/juice.js';
const G=stage($('#c'),{bloom:.4,thr:.85,rad:.6,exposure:1,shadows:false}),{scene,cam}=G;
const U=1/60,PAL=[['#ffb27a','#c4562f','#ffe2c4'],['#8fd3ff','#2e6fb0','#e2f4ff'],['#c9a6ff','#6a3fb5','#f0e4ff'],['#ffd86e','#b3801a','#fff3c4'],['#7fe3c0','#1f8a6a','#dcfff2'],['#ff8fb0','#b03a62','#ffe0ea']];
let st='title',P=[],b,score=0,best=store.get('oc-best'),cur=0,time=0,tshake=0,cx=0,cy=0,zoomK=0;
scene.background=new THREE.Color(0x070a1f);scene.fog=new THREE.FogExp2(0x070a1f,.012);
scene.add(new THREE.AmbientLight(0x8090c0,.55));const sun=new THREE.DirectionalLight(0xfff0dd,3.2);sun.position.set(-6,8,10);scene.add(sun);
// glow sprite texture
const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
// starfield layers + nebula sprites
const layers=[];for(const [n,z,sz] of [[260,-60,.22],[140,-34,.34],[60,-18,.5]]){const a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*160;a[i*3+1]=(Math.random()-.5)*220;a[i*3+2]=z}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xf3ecd8,size:sz,map:gt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pts.userData.f=1-(-z/70);scene.add(pts);layers.push(pts)}
const neb=[];for(const [c,x,y,s] of [[0x6a3fd0,-14,10,70],[0x2a7fd0,16,-8,80],[0xd04a8a,-4,-26,70],[0x3fd0b0,22,28,60]]){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:c,transparent:true,opacity:.09,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(x,y,-48);m.scale.set(s,s,1);scene.add(m);neb.push(m)}
// planet textures
function ptex(col){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,col[2]);gr.addColorStop(.5,col[0]);gr.addColorStop(1,col[1]);g.fillStyle=gr;g.fillRect(0,0,512,256);
 for(let i=0;i<26;i++){const y=Math.random()*256,h=4+Math.random()*22;g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,30'},${.05+Math.random()*.12})`;g.beginPath();g.ellipse(256,y,300,h,0,0,6.3);g.fill()}
 for(let i=0;i<1500;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.05})`;g.fillRect(Math.random()*512,Math.random()*256,2+Math.random()*10,1)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;return t}
function mkPlanet(p){const g=new THREE.Group(),r=p.r*U;const m=new THREE.Mesh(new THREE.SphereGeometry(r,48,32),new THREE.MeshStandardMaterial({map:ptex(p.col),roughness:.7,metalness:0,emissive:new THREE.Color(p.col[1]),emissiveIntensity:.12}));g.add(m);
 const atm=new THREE.Mesh(new THREE.SphereGeometry(r*1.12,32,24),new THREE.MeshBasicMaterial({color:p.col[0],transparent:true,opacity:.2,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(atm);
 const ringG=new THREE.Mesh(new THREE.RingGeometry((p.r+34)*U-.03,(p.r+34)*U+.03,96),new THREE.MeshBasicMaterial({color:0xf2c46d,transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending}));g.add(ringG);
 const cc=document.createElement('canvas');cc.width=256;cc.height=128;{const q=cc.getContext('2d');for(let i=0;i<46;i++){q.fillStyle='rgba(255,255,255,'+(.08+Math.random()*.22)+')';q.beginPath();q.ellipse(Math.random()*256,Math.random()*128,10+Math.random()*34,2+Math.random()*7,0,0,6.3);q.fill()}}
 const ct=new THREE.CanvasTexture(cc);ct.wrapS=THREE.RepeatWrapping;const cl=new THREE.Mesh(new THREE.SphereGeometry(r*1.03,40,28),new THREE.MeshStandardMaterial({map:ct,transparent:true,opacity:.7,depthWrite:false,roughness:1,alphaMap:ct}));g.add(cl);p.cloud=cl;
 m.material.bumpMap=m.material.map;m.material.bumpScale=.6;
 if(Math.random()<.5){const rg=new THREE.Mesh(new THREE.RingGeometry(r*1.5,r*2.1,64),new THREE.MeshStandardMaterial({color:p.col[2],transparent:true,opacity:.55,side:THREE.DoubleSide,roughness:.9,emissive:p.col[0],emissiveIntensity:.15}));rg.rotation.x=1.15;rg.rotation.y=.3;g.add(rg)}
 if(Math.random()<.6){const mo=new THREE.Mesh(new THREE.SphereGeometry(r*.16,20,14),new THREE.MeshStandardMaterial({color:0xcfcfe0,roughness:.9,emissive:0x222233,emissiveIntensity:.3}));mo.userData={a:Math.random()*6.28,rr:r*1.7,sp:.4+Math.random()*.5};g.add(mo);p.moon=mo}
 g.position.set(p.x*U,-p.y*U,0);scene.add(g);p.g=g;p.mesh=m;p.ring=ringG;p.pop=1}
// asteroid belt (parallax) and shooting stars
const belt=new THREE.Group(),rockG=new THREE.IcosahedronGeometry(1,0),rocks=new THREE.InstancedMesh(rockG,new THREE.MeshStandardMaterial({color:0x8a7f96,roughness:.95,flatShading:true,emissive:0x1a1626,emissiveIntensity:.5}),220),_o=new THREE.Object3D();
for(let i=0;i<220;i++){const a=i/220*6.28*1.0,rr=15+Math.random()*7,sz=.08+Math.random()*.34;_o.position.set(Math.cos(a)*rr*1.6,Math.sin(a)*rr*.55+(Math.random()-.5)*2,-14-Math.random()*12);_o.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);_o.scale.setScalar(sz);_o.updateMatrix();rocks.setMatrixAt(i,_o.matrix)}belt.add(rocks);belt.rotation.z=.5;scene.add(belt);
const shoot=[];function mkShoot(){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.045).translate(-1.7,0,0),new THREE.MeshBasicMaterial({color:0xcfe8ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.userData={t:0,l:.7+Math.random()*.4};m.position.set(cam.position.x+(Math.random()-.3)*14,cam.position.y+4+Math.random()*10,-8);m.rotation.z=3.5+Math.random()*.4;scene.add(m);shoot.push(m)}
let nsh=2;
function deco(dt){belt.position.set(cam.position.x*.75,cam.position.y*.75,0);belt.rotation.z+=dt*.012;
 for(const p of P){if(p.mesh)p.mesh.rotation.y+=dt*.12;if(p.cloud)p.cloud.rotation.y+=dt*.2;if(p.moon){const u=p.moon.userData;u.a+=dt*u.sp;p.moon.position.set(Math.cos(u.a)*u.rr,Math.sin(u.a*.8)*.25,Math.sin(u.a)*u.rr*.5)}}
 nsh-=dt;if(nsh<=0&&shoot.length<3){mkShoot();nsh=2+Math.random()*4}
 for(let i=shoot.length-1;i>=0;i--){const m=shoot[i],u=m.userData;u.t+=dt;m.position.x+=Math.cos(m.rotation.z)*-14*dt*-1;m.position.y+=Math.sin(m.rotation.z)*-14*dt*-1;m.material.opacity=Math.sin(Math.min(1,u.t/u.l)*Math.PI);if(u.t>u.l){scene.remove(m);shoot.splice(i,1)}}}
const mk=(prev,i)=>{const r=40+Math.random()*26,ang=-Math.PI/2+(Math.random()-.5)*1.5,d=210+Math.random()*80+r;const p={x:prev.x+Math.cos(ang)*d,y:prev.y+Math.sin(ang)*d,r,col:PAL[i%PAL.length],w:(2.4-r/50)*(Math.random()<.5?1:-1)};mkPlanet(p);return p};
// ball + trail + fx pools
const ball=new THREE.Group();const core=new THREE.Mesh(new THREE.SphereGeometry(.14,20,16),new THREE.MeshBasicMaterial({color:0xfffbe8}));const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:0xffd89a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));halo.scale.set(1.4,1.4,1);ball.add(core,halo);scene.add(ball);
const spr=[];function spark(x,y,col,n,sp,life,sz){for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.set(x,y,0);const a=Math.random()*6.28,v=sp*(.3+Math.random());spr.push({s,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:life*(.6+Math.random()*.8),t:0,z:sz*(.6+Math.random()*.8)});scene.add(s)}}
const rings=[];function shock(x,y,col,r0,r1){const m=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y,0);scene.add(m);rings.push({m,t:0,r0,r1})}
let trailT=0;
function clear(){for(const p of P)scene.remove(p.g);for(const q of spr)scene.remove(q.s);for(const q of rings)scene.remove(q.m);spr.length=0;rings.length=0}
function reset(){clear();P=[];const p0={x:0,y:0,r:56,col:PAL[0],w:2};mkPlanet(p0);P.push(p0);for(let i=1;i<5;i++)P.push(mk(P[i-1],i));cur=0;score=0;b={a:Math.PI,dir:P[0].w>0?1:-1,fly:false,x:0,y:0,vx:0,vy:0,t:0};orbitPos();cx=P[0].x;cy=-innerHeight*.22*0+0;cy=-170}
function orbitPos(){const p=P[cur];b.x=p.x+Math.cos(b.a)*(p.r+20);b.y=p.y+Math.sin(b.a)*(p.r+20)}
function release(){if(st!=='play'||b.fly)return;b.fly=true;b.t=0;const sp=440;b.vx=-Math.sin(b.a)*b.dir*sp;b.vy=Math.cos(b.a)*b.dir*sp;tone(380,.2,'sine',.06,1.8);tshake=Math.max(tshake,.1);spark(b.x*U,-b.y*U,0xffe9b0,8,2,.4,.6);shock(b.x*U,-b.y*U,0xffe9b0,.2,.8)}
function over(){st='dead';tone(140,.6,'sawtooth',.07,.4);tshake=.9;spark(b.x*U,-b.y*U,0xff8f8f,30,5,.9,.9);shock(b.x*U,-b.y*U,0xff8f8f,.3,3);ball.visible=false;setTimeout(()=>{const nb=score>best;if(nb){best=score;store.set('oc-best',best)}$('#fs').textContent=score;$('#fb').textContent=nb?'A new best orbit.':'Best: '+best;$('#over').classList.remove('hide');st='over'},700)}
loop(rdt=>{time+=rdt;const dt=rdt;deco(dt);
 if(st==='play'||st==='title'){if(!b.fly){b.a+=b.dir*Math.abs(P[cur].w)*.7*dt;orbitPos()}else{b.x+=b.vx*dt;b.y+=b.vy*dt;b.t+=dt;
  for(let i=cur+1;i<P.length;i++){const p=P[i],d=Math.hypot(b.x-p.x,b.y-p.y);if(d<p.r+34){cur=i;b.fly=false;b.a=Math.atan2(b.y-p.y,b.x-p.x);b.dir=Math.sign(b.vx*(b.y-p.y)-b.vy*(b.x-p.x))||1;score++;$('#sc').textContent=score;tone(520+score*18,.3,'triangle',.08);
   const c=new THREE.Color(p.col[0]);p.pop=0;spark(p.x*U,-p.y*U,c,26,4,.9,.9);spark(p.x*U,-p.y*U,0xfff3d0,12,3,.7,.6);shock(p.x*U,-p.y*U,c,p.r*U,(p.r+110)*U);shock(p.x*U,-p.y*U,0xffffff,p.r*U,(p.r+60)*U);tshake=.35;zoomK=1;
   while(P.length<cur+5)P.push(mk(P[P.length-1],P.length));break}}
  if(st==='play'&&(b.t>2.6||Math.hypot(b.x-P[cur].x,b.y-P[cur].y)>900))over()}
  if(st==='title'&&b.fly)b.fly=false}
 // planets
 P.forEach((p,i)=>{p.mesh.rotation.y+=Math.sign(p.w)*.12*dt;p.pop=Math.min(1,p.pop+dt*2.6);const k=1+.16*Math.sin(p.pop*Math.PI)*(1-p.pop*.4);p.g.scale.setScalar(k);p.ring.material.opacity=i===cur+1?.85:.28+.08*Math.sin(time*3+i);p.ring.scale.setScalar(1+(i===cur+1?Math.sin(time*4)*.015:0));p.g.visible=i>=cur-1});
 // ball
 ball.position.set(b.x*U,-b.y*U,.1);const pu=1+.1*Math.sin(time*10);halo.scale.set(1.1*pu,1.1*pu,1);ball.visible=st!=='dead'&&st!=='over';
 trailT-=dt;if(b.fly&&trailT<=0&&ball.visible){trailT=.012;spark(b.x*U,-b.y*U,0xffd89a,1,.1,.45,.5)}else if(!b.fly&&ball.visible&&trailT<=0){trailT=.04;spark(b.x*U,-b.y*U,0xffd89a,1,.1,.4,.55)}
 for(let i=spr.length-1;i>=0;i--){const q=spr[i];q.t+=dt;q.s.position.x+=q.vx*dt;q.s.position.y+=q.vy*dt;q.vx*=.97;q.vy*=.97;const k=q.t/q.l;q.s.material.opacity=Math.max(0,1-k);const z=q.z*(1-k*.6);q.s.scale.set(z,z,1);if(k>=1){scene.remove(q.s);q.s.material.dispose();spr.splice(i,1)}}
 for(let i=rings.length-1;i>=0;i--){const q=rings[i];q.t+=dt;const k=q.t/.7,e=ease.out(Math.min(1,k)),s=q.r0+(q.r1-q.r0)*e;q.m.scale.set(s,s,1);q.m.material.opacity=Math.max(0,.9*(1-k));if(k>=1){scene.remove(q.m);rings.splice(i,1)}}
 // camera
 const T=P[cur];cx+=(T.x-cx)*Math.min(1,dt*3);cy+=(T.y-170-cy)*Math.min(1,dt*3);zoomK=Math.max(0,zoomK-dt*3);tshake=Math.max(0,tshake-dt*1.6);
 const asp=innerWidth/innerHeight,dist=(asp<1?20:13)-zoomK*zoomK*2,sx=(Math.random()-.5)*tshake*.5,sy=(Math.random()-.5)*tshake*.5;
 cam.position.set(cx*U+sx+Math.sin(time*.3)*.25,-cy*U+sy-1.2,dist);cam.lookAt(cx*U,-cy*U+.2,0);
 layers.forEach(l=>{l.position.x=cx*U*l.userData.f;l.position.y=-cy*U*l.userData.f});neb.forEach((n,i)=>{n.position.x=cx*U*.9+[-14,16,-4,22][i];n.position.y=-cy*U*.9+[10,-8,-26,28][i]});
 G.render()});
function start(){reset();ball.visible=true;st='play';$('#sc').textContent=0;$('#title').classList.add('hide');$('#over').classList.add('hide')}
$('#go').onclick=e=>{e.stopPropagation();start()};$('#retry').onclick=e=>{e.stopPropagation();start()};
addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.back'))return;release()});
addEventListener('keydown',e=>{if(e.code==='Space')st==='play'?release():st==='title'&&start()});
reset();window.__g={get st(){return st},get score(){return score},release,start,get ang(){return b.a},get tgt(){const p=P[cur+1];return Math.atan2(p.y-b.y,p.x-b.x)},get vang(){return Math.atan2(b.dir*Math.cos(b.a),-b.dir*Math.sin(b.a))},get fly(){return b.fly}};
