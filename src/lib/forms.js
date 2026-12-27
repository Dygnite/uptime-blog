/* Обложки: у каждой темы своя форма потока. u — вдоль линии 0..1, k — номер нити -1..1, t — время.
   Эти же формы рисуют картинки для соцсетей (src/lib/og.js). */
const {sin,cos,exp,PI,abs,min,max}=Math;
const st=(a,b,x)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export const forms={
 heal:(u,k,t)=>k*.7+.42*sin(k*23+t*.8)*exp(-(((u-.52)/.11)**2))*(.35+.65*abs(sin(t*.45)))+.03*sin(u*8+t),
 focus:(u,k,t)=>(1-st(.1,.72,u))*.8*sin(u*8+k*6+t*.7)+k*.05,
 sieve:(u,k,t)=>k*(.92-.38*st(.24,.34,u)-.36*st(.6,.7,u))+.03*sin(u*10+t+k*2)*(1-u),
 branch:(u,k,t)=>{const b=Math.round(k*2),s=st(.22,.7,u);return k*.07*(1-s)+s*(b*.4+(k*2-b)*.1)+.025*sin(u*8+t+b)},
 gate:(u,k,t)=>k*(.88-.8*exp(-(((u-.5)/.12)**2)))+.03*sin(u*7+t+k),
 rewind:(u,k,t)=>.5+k*.2-.95*st(.05,.58,u)+.95*st(.6,.74,u)+.03*sin(u*9+t+k*2),
 squeeze:(u,k,t)=>k*(.06+.86*(1-u)**2.2)+.05*sin(u*7+t+k*2)*(1-u),
 pods:(u,k,t)=>k*(.05+.72*abs(sin(3*PI*u+t*.35)))+.05*sin(u*5+t),
 lanes:(u,k,t)=>{const b=Math.round(k*1.2),s=sin(PI*u)**.6;return b*.58*s+(k-b*.8)*.3+.03*sin(u*9+t*1.4+b*2)},
 braid:(u,k,t)=>.52*sin(u*8+t*.6+Math.floor((k+1)*1.49)*2*PI/3)+(((k+1)*1.49)%1-.5)*.26,
 spike:(u,k,t)=>.45+k*.2+.03*sin(u*16+t*2+k*3)-(1.05+.25*k)*exp(-(((u-.62)/.055)**2))*(.88+.12*sin(t*1.6)),
 rise:(u,k,t)=>.78-u**1.7*(.35+(k+1)*.62)+.04*sin(u*6+t+k*2)};
export const kinds=Object.keys(forms);
