import {posts} from '../../lib/site.js';
import {picture} from '../../lib/og.js';
export const getStaticPaths=async()=>[{params:{id:'home'},props:{title:'Аптайм: DevOps вместе с ИИ',cover:'braid'}},...(await posts()).map(p=>({params:{id:p.id},props:p.data}))];
export const GET=async({props})=>new Response(await picture(props),{headers:{'Content-Type':'image/png'}});
