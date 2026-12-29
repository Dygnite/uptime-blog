import {posts} from '../../lib/site.js';
import {groups,notes} from '../../lib/base.js';
import {picture} from '../../lib/og.js';
export const getStaticPaths=async()=>[{params:{id:'home'},props:{title:'Аптайм: DevOps вместе с ИИ',cover:'braid'}},...(await posts()).map(p=>({params:{id:p.id},props:p.data})),
  {params:{id:'base'},props:{title:'База: технологии DevOps',tag:'База',cover:'lanes'}},
  ...(await groups()).flatMap(g=>g.items).map(t=>({params:{id:`base-${t.id}`},props:{title:t.data.title,tag:'База',cover:t.data.cover}})),
  ...(await notes()).map(({note:n,tech})=>({params:{id:`base-${n.id.replace('/','-')}`},props:{title:n.data.title,tag:tech.data.title,cover:n.data.cover}}))];
export const GET=async({props})=>new Response(await picture(props),{headers:{'Content-Type':'image/png'}});
