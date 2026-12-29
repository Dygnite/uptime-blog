import {getCollection} from 'astro:content';
import {GROUPS} from '../content.config.js';
import {url} from './site.js';
export const baseUrl=id=>url(`base/${id}/`);
/* Технологии по группам, в порядке GROUPS */
export const groups=async()=>{const all=(await getCollection('base')).sort((a,b)=>a.data.order-b.data.order);return GROUPS.map(name=>({name,items:all.filter(t=>t.data.group===name)}))};
/* Статьи блога о технологии: совпадение ищем по полю tag */
export const about=(tech,posts)=>{const words=(tech.data.tags??[tech.data.title]).map(w=>w.toLowerCase());return posts.filter(p=>words.some(w=>p.data.tag.toLowerCase().includes(w)))};
