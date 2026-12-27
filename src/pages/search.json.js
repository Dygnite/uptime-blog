import {posts,plain} from '../lib/site.js';
export const GET=async()=>Response.json(Object.fromEntries((await posts()).map(p=>[p.id,`${p.data.title} ${p.data.lead} ${p.data.tag} ${plain(p.rendered.html)}`.toLowerCase()])));
