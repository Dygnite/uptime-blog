import './net.js';
import {repaint} from './covers.js';
import {$,calm} from './canvas.js';
/* Поиск и темы. Полный текст статей лежит в search.json и загружается, когда поиск понадобился */
const cards=[...$('rows').querySelectorAll('.card')],groups=[...$('rows').children],buttons=[...$('topics').children];
let topic='Все',index=null,loading=null;
const load=()=>loading??=fetch($('q').dataset.index).then(r=>r.ok?r.json():Promise.reject()).then(x=>{index=x;list()}).catch(()=>{loading=null});
const text=c=>index?.[c.dataset.id]??c.textContent.toLowerCase();
const list=()=>{const q=$('q').value.trim().toLowerCase();let n=0;
  for(const c of cards){c.hidden=!((topic==='Все'||c.dataset.topic===topic)&&text(c).includes(q));if(!c.hidden)n++}
  for(const g of groups)g.hidden=!g.querySelector('.card:not([hidden])');
  $('none').hidden=n>0;for(const b of buttons)b.setAttribute('aria-pressed',b.textContent===topic);repaint()};
const save=()=>history.replaceState({...history.state,q:$('q').value,topic},'');
const names=on=>{for(const c of cards)c.style.viewTransitionName=on?'c-'+c.dataset.id:''};
for(const b of buttons)b.onclick=()=>{topic=b.textContent;save();
  if(calm||!document.startViewTransition)return list();
  names(true);const v=document.startViewTransition(list);v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>names(false))};
$('q').onfocus=load;$('q').oninput=()=>{load();save();list()};
const old=history.state;if(old?.q)$('q').value=old.q;if(buttons.some(b=>b.textContent===old?.topic))topic=old.topic;
if($('q').value)load();
list();
