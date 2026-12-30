import './covers.js';
import './toc.js';
import {$} from './canvas.js';
/* Копирование кода */
for(const w of document.querySelectorAll('.pre')){const pre=w.querySelector('pre'),b=document.createElement('button');b.type='button';b.textContent='Копировать';w.append(b);
  b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Скопировано'}catch{getSelection().selectAllChildren(pre);b.textContent='Выделено'}setTimeout(()=>b.textContent='Копировать',1800)}}
const bar=()=>{const m=document.documentElement.scrollHeight-innerHeight;$('bar').style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`};
addEventListener('scroll',bar,{passive:true});addEventListener('resize',bar);
bar();
/* «Назад» возвращает на то же место списка, если пришли из него */
const exit=$('exit'),home=exit.href.split('#')[0];
exit.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;if(document.referrer.split('#')[0]===home&&history.length>1){e.preventDefault();history.back()}};
addEventListener('keydown',e=>{if(e.key==='Escape')exit.click()});
