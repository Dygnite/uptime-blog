import './covers.js';
import {$,calm} from './canvas.js';
/* Копирование кода */
for(const w of document.querySelectorAll('.pre')){const pre=w.querySelector('pre'),b=document.createElement('button');b.type='button';b.textContent='Копировать';w.append(b);
  b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Скопировано'}catch{getSelection().selectAllChildren(pre);b.textContent='Выделено'}setTimeout(()=>b.textContent='Копировать',1800)}}
/* Оглавление: отметка текущего раздела */
const toc=$('toc'),wide=matchMedia('(min-width:1180px)'),heads=[...document.querySelectorAll('article h2')];let mark=-2;
const spy=()=>{if(!toc||!heads.length)return;const end=heads[0].parentElement.getBoundingClientRect().bottom<innerHeight*.45,n=end?heads.length-1:heads.findLastIndex(x=>x.getBoundingClientRect().top<innerHeight*.3);
  toc.classList.toggle('gone',wide.matches&&toc.getBoundingClientRect().top<150);
  if(n===mark)return;mark=n;const li=[...toc.querySelectorAll('li')];li.forEach((x,i)=>i===n?x.firstElementChild.setAttribute('aria-current','true'):x.firstElementChild.removeAttribute('aria-current'));
  const d=toc.querySelector('ol i').style;d.opacity=n<0?0:1;d.transform=`translateY(${li[Math.max(0,n)].offsetTop}px)`};
const respy=()=>{mark=-2;spy()};
if(toc){toc.open=wide.matches;
  toc.querySelectorAll('a').forEach((a,i)=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if(!wide.matches)toc.open=false;history.replaceState(history.state,'',a.hash);heads[i].tabIndex=-1;heads[i].focus({preventScroll:true});heads[i].scrollIntoView({behavior:calm?'auto':'smooth'})});
  wide.addEventListener('change',()=>{toc.open=wide.matches;respy()})}
const bar=()=>{const m=document.documentElement.scrollHeight-innerHeight;$('bar').style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`};
addEventListener('scroll',()=>{bar();spy()},{passive:true});addEventListener('resize',()=>{bar();respy()});
bar();spy();
/* «Закрыть» возвращает на то же место списка, если пришли из него */
const exit=$('exit'),home=exit.href.split('#')[0];
exit.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;if(document.referrer.split('#')[0]===home&&history.length>1){e.preventDefault();history.back()}};
addEventListener('keydown',e=>{if(e.key==='Escape')exit.click()});
