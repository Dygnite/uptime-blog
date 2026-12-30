import {$,fit,ink,HOT,calm,seen,animate} from './canvas.js';
const {sin,cos,exp,PI,abs,min,max,hypot}=Math;
/* Сеть, которая восстанавливается */
const net=$('net'),N=430,nodes=[],links=[],near=[],pulses=[],ptr={x:-1e4,y:-1e4};
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.399963;nodes.push({x:r*cos(a),y,z:r*sin(a),ox:0,oy:0,vx:0,vy:0,off:0});near.push([])}
nodes.forEach((a,i)=>{nodes.map((b,j)=>[(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2,j]).sort((p,q)=>p[0]-q[0]).slice(1,6).forEach(([,j])=>{if(!near[i].includes(j)){near[i].push(j);near[j].push(i);links.push([i,j])}})});
for(let i=0;i<22;i++){const a=i*19%N;pulses.push({a,b:near[a][0],p:i/22})}
/* Сеть справа от текста, а не под ним: те же условия, что у .hero в site.css */
const beside=matchMedia('(min-width:861px),(orientation:landscape) and (max-height:500px) and (min-width:640px)');
let says=[],T=2,hitAt=0,down=0,R=0,cx=0,cy=0;
function drawNet(dt){
  const[c,w,h]=fit(net);if(!w)return;
  const wide=beside.matches;R=wide?min(h*.44,w*.27):min(w*.41,h*.235);cx=wide?w*.735:w/2;cy=wide?h*.5:h-R-26;
  T+=dt;const a=T*.09,ca=cos(a),sa=sin(a),br=1+.018*sin(T*.9);let left=0;
  for(const n of nodes){
    const X=n.x*ca+n.z*sa,Z=n.z*ca-n.x*sa,Y=n.y*.94-Z*.34,D=Z*.94+n.y*.34,s=R*br*(1+D*.12);
    n.bx=cx+X*s;n.by=cy+Y*s;n.d=D;
    if(n.off>0){n.off-=dt;left++}
    const dx=n.bx+n.ox-ptr.x,dy=n.by+n.oy-ptr.y,q=hypot(dx,dy)||1,k=n.off>0?1.2:16;
    if(q<100&&D>-.2){const f=(1-q/100)*620;n.vx+=dx/q*f*dt;n.vy+=dy/q*f*dt}
    n.vx-=n.ox*k*dt;n.vy-=n.oy*k*dt;const g=exp(-3.4*dt);n.vx*=g;n.vy*=g;n.ox+=n.vx*dt;n.oy+=n.vy*dt;
    n.sx=n.bx+n.ox;n.sy=n.by+n.oy;
  }
  c.strokeStyle=ink;
  for(let b=0;b<4;b++){c.globalAlpha=[.1,.2,.38,.68][b];c.lineWidth=[.7,.8,.9,1.1][b];c.beginPath();
    for(const[i,j]of links){const p=nodes[i],q=nodes[j];if(p.off>0||q.off>0||min(3,(p.d+1.0)*2|0)!==b)continue;c.moveTo(p.sx,p.sy);c.lineTo(q.sx,q.sy)}c.stroke()}
  for(const n of nodes){c.globalAlpha=n.off>0?1:.25+.37*(n.d+1);c.fillStyle=n.off>0?HOT:ink;const r=n.off>0?3:1.3+(n.d+1)*.8;c.fillRect(n.sx-r/2,n.sy-r/2,r,r)}
  c.fillStyle=c.strokeStyle=HOT;c.lineWidth=2.2;
  for(const p of pulses){p.p+=dt*1.1;if(p.p>=1){p.p=0;const o=p.a;p.a=p.b;const v=near[p.a].filter(x=>x!==o&&nodes[x].off<=0);p.b=v.length?v[Math.random()*v.length|0]:o}
    const A=nodes[p.a],B=nodes[p.b];if(A.off>0||B.off>0)continue;
    const x=A.sx+(B.sx-A.sx)*p.p,y=A.sy+(B.sy-A.sy)*p.p,e=max(0,p.p-.6);c.globalAlpha=.25+.375*(A.d+1);
    c.beginPath();c.moveTo(A.sx+(B.sx-A.sx)*e,A.sy+(B.sy-A.sy)*e);c.lineTo(x,y);c.stroke();c.beginPath();c.arc(x,y,2.6+A.d,0,7);c.fill()}
  c.globalAlpha=1;
  if(hitAt&&says.length&&performance.now()-hitAt>[1900,950][says.length-1])$('state').textContent=says.shift();
  if(hitAt&&!left){$('state').textContent=`Восстановлено за ${((performance.now()-hitAt)/1000).toFixed(1).replace('.',',')} с`;hitAt=0}
}
const word=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c;
function strike(x,y){
  let n=0;for(const o of nodes){const dx=o.sx-x,dy=o.sy-y,q=hypot(dx,dy)||1;if(q<R*.48&&o.d>-.1){const f=(1.25-q/(R*.48))*R*2.6;o.vx+=dx/q*f*(.6+Math.random());o.vy+=dy/q*f*(.6+Math.random());o.off=1.9+Math.random()*2;n++}}
  if(!n)return;hitAt=performance.now();
  $('state').textContent=`Потеряно ${n} ${word(n,'узел','узла','узлов')}`;says=['Ищу причину','Проверяю исправление'];
  if(calm){for(const o of nodes)o.off=o.vx=o.vy=0;hitAt=0;$('state').textContent=`Отключено и восстановлено: ${n} ${word(n,'узел','узла','узлов')}`}
}
const at=e=>{const r=net.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
net.onpointermove=e=>{if(e.pointerType!=='touch')[ptr.x,ptr.y]=at(e)};net.onpointerleave=()=>ptr.x=-1e4;
net.onclick=e=>strike(...at(e));$('hit').onclick=()=>strike(cx+(Math.random()-.5)*R*.9,cy+(Math.random()-.5)*R*.9);
animate(dt=>{if(seen(net))drawNet(dt)},()=>drawNet(0));
