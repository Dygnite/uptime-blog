import {getCollection} from 'astro:content';
import {GROUPS} from '../content.config.js';
import {url} from './site.js';
export const baseUrl=id=>url(`base/${id}/`);
/* Технологии по группам, в порядке GROUPS */
export const groups=async()=>{const all=(await getCollection('base')).sort((a,b)=>a.data.order-b.data.order);return GROUPS.map(name=>({name,items:all.filter(t=>t.data.group===name)}))};
/* Статьи раздела, новые первыми. tech — страница технологии, к которой относится статья */
export const notes=async()=>{const all=await getCollection('base');return (await getCollection('notes',n=>import.meta.env.DEV||!n.data.draft)).map(note=>{const tech=all.find(t=>t.id===note.id.split('/')[0]);if(!tech)throw new Error(`Нет технологии для статьи ${note.id}`);return{note,tech}}).sort((a,b)=>b.note.data.date-a.note.data.date||a.note.data.order-b.note.data.order)};
export const count=n=>`${n} ${n%10===1&&n%100!==11?'статья':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'статьи':'статей'}`;
/* Статьи блога о технологии: совпадение ищем по полю tag. Латинское слово сравнивается целиком, чтобы «Git» не находил GitOps */
export const about=(tech,posts)=>{const words=(tech.data.tags??[tech.data.title]).map(w=>w.toLowerCase());return posts.filter(p=>words.some(w=>new RegExp(`(?<![a-z])${w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(?![a-z])`).test(p.data.tag.toLowerCase())))};
/* Кнопки технологий на главной: только те, о которых есть статья. Общая метка CI/CD не в счёт: по ней одна статья попала бы сразу в Jenkins и GitLab */
export const filters=async(posts,notes)=>(await groups()).flatMap(g=>g.items).map(t=>{
  const words=(t.data.tags??[t.data.title]).filter(w=>w!=='CI/CD');
  return{id:t.id,name:t.data.title.split(' и ')[0],posts:about({data:{...t.data,tags:words}},posts),notes:notes.filter(n=>n.tech.id===t.id)}}).filter(t=>t.posts.length||t.notes.length);
