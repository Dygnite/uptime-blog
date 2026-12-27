import {forms,kinds} from '../lib/forms.js';
import {fit,ink,HOT,calm,seen,animate} from './canvas.js';
const flows=new Set;
function paint(s){
  const[c,w,h]=fit(s.cv);if(!w)return;
  const f=forms[s.kind],n=34,m=56,y=(u,k)=>h/2+f(u,k,s.t)*h*.42*(1+.12*s.e);
  c.lineWidth=1;c.strokeStyle=ink;c.globalAlpha=.5;c.beginPath();
  for(let i=0;i<n;i++){const k=i/(n-1)*2-1;for(let j=0;j<=m;j++){const u=j/m;j?c.lineTo(u*w,y(u,k)):c.moveTo(0,y(0,k))}}
  c.stroke();c.globalAlpha=1;c.fillStyle=HOT;
  for(let i=0;i<7;i++){const u=(i*.382+s.t*(.05+i%3*.018))%1,k=((i*.618)%1)*2-1;c.beginPath();c.arc(u*w,y(u,k),3.2,0,7);c.fill()}
}
const flow=(cv,kind,live)=>{const s={cv,kind,live,t:kinds.indexOf(kind)*3+1,e:live?1:0,to:live?1:0};flows.add(s);paint(s);return s};
for(const cv of document.querySelectorAll('canvas[data-kind]')){
  const card=cv.closest('.card'),s=flow(cv,cv.dataset.kind,!card&&!calm);
  if(card&&!calm){card.addEventListener('pointerenter',()=>s.to=1);card.addEventListener('focus',()=>s.to=1);card.addEventListener('pointerleave',()=>s.to=0);card.addEventListener('blur',()=>s.to=0)}
}
animate(dt=>{for(const s of flows){s.e+=(s.to-s.e)*Math.min(1,dt*4);if((s.to||s.e>.01)&&seen(s.cv)){s.t+=dt*1.3*s.e;paint(s)}}},()=>{for(const s of flows)paint(s)});
export const repaint=()=>{for(const s of flows)paint(s)};
