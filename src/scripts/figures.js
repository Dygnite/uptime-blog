import {$,fit,ink,HOT,calm,seen,animate} from './canvas.js';
const {sin,cos,exp,PI,abs,min,max,hypot}=Math;
/* Обо мне: одна сеть, четыре фигуры */
const fc=$('form'),M=405,figs=[
 i=>{const l=i/81|0,k=i%81;return[(k%9-4)*.175,(l-2)*.32,((k/9|0)-4)*.175]},
 i=>{const a=(i/9|0)/45*2*PI,b=i%9/9*2*PI,q=1+sin(a)**2,x=1.12*cos(a)/q,y=1.25*sin(a)*cos(a)/q,d=.13;return[x*1.05+d*cos(b)*sin(a),y+d*cos(b)*cos(a)*1.1,.24*cos(a+PI/2)*-1+d*sin(b)]},
 i=>{const y=1-2*(i+.5)/M,r=Math.sqrt(1-y*y),a=i*2.399963;return[r*cos(a)*.92,y*.92,r*sin(a)*.92]},
 (i,t)=>{const x=(i%27-13)/12,z=((i/27|0)-7)/9;return[x,-.42*exp(-(((x-.25)/.13)**2))*exp(-z*z*3)*(1+.25*sin(t*2))+.09*sin(x*6+t*1.5)+.06*cos(z*5+t),z]}];
let fig=0,old=0,mix=1,ft=1,auto=!calm,held=0,made=null;
const fp={x:-1e4,y:-1e4},pts=[...Array(M)].map((_,i)=>({p:figs[0](i,1),k:2.6+i*7%13/5,ox:0,oy:0,vx:0,vy:0}));
const make=()=>made??=figs.map(f=>{const P=pts.map((_,i)=>f(i,1)),L=[],nb=P.map(()=>[]);
  P.forEach((a,i)=>P.map((b,j)=>[(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2,j]).sort((p,q)=>p[0]-q[0]).slice(1,5).forEach(([,j])=>{if(!nb[i].includes(j)){nb[i].push(j);nb[j].push(i);L.push([i,j])}}));return{L,nb}});
const beads=[...Array(16)].map((_,i)=>({a:i*25,b:i*25+1,p:i/16}));
function pick(i){if(i!==fig){old=fig;fig=i;mix=calm?1:0}held=0;[...$('acts').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(calm){pts.forEach((o,k)=>o.p=figs[i](k,ft));drawForm(0)}}
function drawForm(dt){
  const[c,w,h]=fit(fc);if(!w)return;make();ft+=dt;mix=min(1,mix+dt*.8);
  if(auto&&(held+=dt)>6)pick((fig+1)%4);
  const S=min(w*.42,h*.42),a=.55*sin(ft*.3)+.35,ca=cos(a),sa=sin(a),tl=.42,ct=cos(tl),st=sin(tl);
  pts.forEach((o,i)=>{const g=figs[fig](i,ft),e=1-exp(-dt*o.k);for(let k=0;k<3;k++)o.p[k]+=(g[k]-o.p[k])*e;
    const X=o.p[0]*ca+o.p[2]*sa,Z=o.p[2]*ca-o.p[0]*sa,Y=o.p[1]*ct-Z*st*-1;o.d=Z*ct-o.p[1]*st;const s=S*(1+o.d*.13),bx=w/2+X*s,by=h/2+Y*s;
    const dx=bx+o.ox-fp.x,dy=by+o.oy-fp.y,q=hypot(dx,dy)||1;if(q<100){const f=(1-q/100)*700;o.vx+=dx/q*f*dt;o.vy+=dy/q*f*dt}
    o.vx-=o.ox*14*dt;o.vy-=o.oy*14*dt;const z=exp(-3.2*dt);o.vx*=z;o.vy*=z;o.ox+=o.vx*dt;o.oy+=o.vy*dt;o.sx=bx+o.ox;o.sy=by+o.oy});
  const net2=(L,al)=>{if(al<=0)return;for(let b=0;b<3;b++){c.globalAlpha=al*[.2,.38,.62][b];c.beginPath();for(const[i,j]of L){const p=pts[i],q=pts[j];if(max(0,min(2,(p.d+.9)*1.7|0))!==b)continue;c.moveTo(p.sx,p.sy);c.lineTo(q.sx,q.sy)}c.stroke()}};
  c.strokeStyle=c.fillStyle=ink;c.lineWidth=.95;
  if(mix<1)net2(made[old].L,1-mix*2.5);net2(made[fig].L,(mix-.35)/.65);
  for(const o of pts){c.globalAlpha=max(.25,min(1,.6+o.d*.4));const r=1.7+o.d*.5;c.fillRect(o.sx-r/2,o.sy-r/2,r,r)}
  c.fillStyle=c.strokeStyle=HOT;c.lineWidth=2.2;
  for(const b of beads){b.p+=dt*1.6;if(b.p>=1){b.p=0;const v=made[fig].nb[b.b].filter(x=>x!==b.a);b.a=b.b;b.b=v[Math.random()*v.length|0]??b.a}
    if(mix<.6)continue;const A=pts[b.a],B=pts[b.b],x=A.sx+(B.sx-A.sx)*b.p,y=A.sy+(B.sy-A.sy)*b.p;if(hypot(A.sx-B.sx,A.sy-B.sy)>S*.6)continue;c.globalAlpha=(mix-.6)/.4;c.beginPath();c.moveTo(A.sx,A.sy);c.lineTo(x,y);c.stroke();c.beginPath();c.arc(x,y,3,0,7);c.fill()}
  c.globalAlpha=1}
fc.onpointermove=e=>{const q=fc.getBoundingClientRect();fp.x=e.clientX-q.left;fp.y=e.clientY-q.top};fc.onpointerleave=()=>fp.x=-1e4;
[...$('acts').children].forEach((b,i)=>b.onclick=()=>{auto=false;$('acts').classList.remove('auto');pick(i)});
$('acts').classList.toggle('auto',auto);pick(0);
animate(dt=>{if(seen(fc))drawForm(dt)},()=>drawForm(0));
