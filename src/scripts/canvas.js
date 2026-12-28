/* Общее для всех рисунков: цвета темы, размер холста, один цикл анимации */
export const $=i=>document.getElementById(i);
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const {min,max}=Math;
export let ink='#141413',HOT='#d97757';
const probe=document.createElement('i');probe.hidden=true;document.body.append(probe);
const tone=()=>{const c=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};ink=c('--ink');HOT=c('--hot')};
export const fit=cv=>{const d=min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight,W=w*d|0,H=h*d|0;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return[c,w,h]};
export const seen=cv=>{const r=cv.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight};

const steps=new Set,redraws=new Set;let last=0;
export const animate=(step,redraw)=>{steps.add(step);redraws.add(redraw);redraw()};
const tick=now=>{requestAnimationFrame(tick);const dt=max(0,min(.04,(now-last)/1000));last=now;for(const f of steps)f(dt)};

const all=()=>{tone();for(const f of redraws)f()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',all);addEventListener('themechange',all);addEventListener('resize',all);
tone();
if(!calm)requestAnimationFrame(t=>{last=t;tick(t)});
