import {getCollection} from 'astro:content';
export const NAME='Аптайм',AUTHOR='Александр Дьяченко';
export const ABOUT='Блог о том, как выпускать изменения без страха, быстро находить причины сбоев и держать сервисы в строю. ИИ помогает, решения остаются за человеком.';
const base=import.meta.env.BASE_URL.replace(/\/$/,'');
/* Адрес внутри сайта с учётом папки, в которой он лежит */
export const url=p=>`${base}/${p}`;
export const postUrl=id=>url(`posts/${id}/`);
export const posts=async()=>(await getCollection('posts',p=>import.meta.env.DEV||!p.data.draft)).sort((a,b)=>b.data.date-a.data.date||a.data.order-b.data.order);
/* Темы на главной идут в этом порядке, новые темы встают после них */
const TOPICS=['ИИ-помощник','Самовосстановление','Фундамент'];
export const byTopic=all=>[...new Set([...TOPICS,...all.map(p=>p.data.topic)])].map(topic=>({topic,items:all.filter(p=>p.data.topic===topic)})).filter(g=>g.items.length);
export const day=d=>new Intl.DateTimeFormat('ru',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(d).replace(/\s*г\.$/,'');
export const plain=html=>html.replace(/<\/?span[^>]*>/g,'').replace(/<[^>]*>/g,' ').replace(/&#x([\da-f]+);/gi,(_,c)=>String.fromCodePoint(parseInt(c,16))).replace(/&#(\d+);/g,(_,c)=>String.fromCodePoint(+c)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
export const minutes=p=>Math.max(1,Math.round(plain(p.rendered.html).split(' ').length/110));
