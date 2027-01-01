import './net.js';
import {repaint} from './covers.js';
import {$,calm} from './canvas.js';
/* Поиск и темы. Полный текст статей лежит в search.json и загружается, когда поиск понадобился */
const cards=[...$('rows').querySelectorAll('.card')],groups=[...$('rows').children],buttons=[...$('topics').children],techs=[...$('techs').children];
let topic='Все',tech='',index=null,loading=null;
const load=()=>loading??=fetch($('q').dataset.index).then(r=>r.ok?r.json():Promise.reject()).then(x=>{index=x;list()}).catch(()=>{loading=null});
const text=c=>index?.[c.dataset.id]??c.textContent.toLowerCase();
const list=()=>{const q=$('q').value.trim().toLowerCase();let n=0;
  /* Статьи «Базы» видны, только когда выбрана технология: без неё на главной один блог */
  for(const c of cards){c.hidden=!((topic==='Все'||c.dataset.topic===topic)&&(tech?c.dataset.tech.split(' ').includes(tech):!c.closest('#notes'))&&text(c).includes(q));if(!c.hidden)n++}
  for(const g of groups)g.hidden=!g.querySelector('.card:not([hidden])');
  $('none').hidden=n>0;$('fresh').hidden=!!(q||tech||topic!=='Все');for(const b of buttons)b.setAttribute('aria-pressed',b.textContent===topic);for(const b of techs)b.setAttribute('aria-pressed',b.dataset.tech===tech);repaint()};
/* Выбранная технология видна в адресе (?tech=docker): такую ссылку можно отправить */
const save=()=>{const u=new URL(location.href);tech?u.searchParams.set('tech',tech):u.searchParams.delete('tech');history.replaceState({...history.state,q:$('q').value,topic,tech},'',u)};
const names=on=>{for(const c of cards)c.style.viewTransitionName=on?'c-'+c.dataset.id.replace('/','--'):''};
const show=()=>{save();
  if(calm||!document.startViewTransition)return list();
  names(true);const v=document.startViewTransition(list);v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>names(false))};
for(const b of buttons)b.onclick=()=>{topic=b.textContent;show()};
/* Повторное нажатие снимает технологию */
for(const b of techs)b.onclick=()=>{tech=tech===b.dataset.tech?'':b.dataset.tech;show()};
$('q').onfocus=load;$('q').oninput=()=>{load();save();list()};
const old=history.state;if(old?.q)$('q').value=old.q;if(buttons.some(b=>b.textContent===old?.topic))topic=old.topic;
/* Состояние вкладки главнее адреса: в нём то, что читатель выбрал последним */
const linked=new URLSearchParams(location.search).get('tech'),want=old?.tech??linked,chosen=techs.find(b=>b.dataset.tech===want);if(chosen)tech=want;
if($('q').value)load();
list();
/* Выбранная кнопка должна быть видна в ряду на телефоне. По ссылке с технологией сразу показываем статьи, а не шапку */
if(chosen){const row=$('techs');row.scrollLeft+=chosen.getBoundingClientRect().left-row.getBoundingClientRect().left-row.clientWidth/2+chosen.offsetWidth/2;
  if(!old&&!location.hash)$('posts').scrollIntoView({behavior:'instant'})}
