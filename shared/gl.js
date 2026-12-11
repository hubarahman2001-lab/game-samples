// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
// three.js scene kit: renderer, soft shadows, bloom, resize. three.js is MIT (vendor/three/LICENSE).
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
export {THREE};
export function stage(canvas,{bloom=.5,thr=.82,rad=.6,shadows=true,exposure=1}={}){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
 r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=exposure;
 if(shadows){r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap}
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,200);
 const comp=new EffectComposer(r);comp.addPass(new RenderPass(scene,cam));
 const bp=new UnrealBloomPass(new THREE.Vector2(256,256),bloom,rad,thr);comp.addPass(bp);comp.addPass(new OutputPass());
 const api={r,scene,cam,comp,bp,THREE,onresize:null,render(){comp.render()}};
 function size(){const w=innerWidth,h=innerHeight;r.setSize(w,h,false);comp.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();api.onresize&&api.onresize(w,h)}
 addEventListener('resize',size);size();return api}
