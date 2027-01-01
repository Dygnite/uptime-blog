import rss from '@astrojs/rss';
import {posts,postUrl,NAME,ABOUT,url} from '../lib/site.js';
import {notes,baseUrl} from '../lib/base.js';
/* Статьи блога и «Базы» одной лентой, новые первыми */
export const GET=async({site})=>{const items=[
  ...(await posts()).map(p=>({data:p.data,path:postUrl(p.id),categories:[p.data.topic,p.data.tag]})),
  ...(await notes()).map(({note,tech})=>({data:note.data,path:baseUrl(note.id),categories:['База',tech.data.title]})),
].sort((a,b)=>b.data.date-a.data.date);
return rss({title:NAME,description:ABOUT,site:new URL(url(''),site),customData:'<language>ru</language>',
  items:items.map(({data:d,path,categories})=>({title:d.title,description:d.lead,pubDate:d.date,categories,link:new URL(path,site).href}))})};
