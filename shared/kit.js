// © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
export const $=s=>document.querySelector(s);
export function fit(c){const r=()=>{const d=Math.min(devicePixelRatio||1,2);c.width=innerWidth*d;c.height=innerHeight*d;c.getContext('2d').setTransform(d,0,0,d,0,0)};r();addEventListener('resize',r)}
let ac;export function tone(f,t=.12,type='sine',v=.07,slide=0){try{ac=ac||new AudioContext();const n=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,n);if(slide)o.frequency.exponentialRampToValueAtTime(f*slide,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+t)}catch(e){}}
export const store={get(k,d=0){try{return+localStorage.getItem(k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
export function loop(fn){let l=performance.now();const f=n=>{fn(Math.min(.033,(n-l)/1e3));l=n;requestAnimationFrame(f)};requestAnimationFrame(f)}
export const back='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
