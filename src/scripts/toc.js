import {$,calm} from './canvas.js';
/* Оглавление: отметка текущего раздела */
const toc=$('toc'),wide=matchMedia('(min-width:1180px)'),heads=[...document.querySelectorAll('article h2,.shelf h2')];let mark=-2;
const spy=()=>{if(!toc||!heads.length)return;const end=heads[0].closest('article,#shelves').getBoundingClientRect().bottom<innerHeight*.45||scrollY+innerHeight>document.documentElement.scrollHeight-2,n=end?heads.length-1:heads.findLastIndex(x=>x.getBoundingClientRect().top<innerHeight*.3);
  if(n===mark)return;mark=n;const li=[...toc.querySelectorAll('li')];li.forEach((x,i)=>i===n?x.firstElementChild.setAttribute('aria-current','true'):x.firstElementChild.removeAttribute('aria-current'));
  const d=toc.querySelector('ol i').style;d.opacity=n<0?0:1;d.transform=`translateY(${li[Math.max(0,n)].offsetTop}px)`};
const respy=()=>{mark=-2;spy()};
if(toc){toc.open=wide.matches;
  toc.querySelectorAll('a').forEach((a,i)=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if(!wide.matches)toc.open=false;history.replaceState(history.state,'',a.hash);heads[i].tabIndex=-1;heads[i].focus({preventScroll:true});heads[i].scrollIntoView({behavior:calm?'auto':'smooth'})});
  wide.addEventListener('change',()=>{toc.open=wide.matches;respy()})}
addEventListener('scroll',spy,{passive:true});addEventListener('resize',respy);
spy();
