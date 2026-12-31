import {posts,plain} from '../lib/site.js';
import {notes} from '../lib/base.js';
const text=(p,tag)=>`${p.data.title} ${p.data.lead} ${tag} ${plain(p.rendered.html)}`.toLowerCase();
export const GET=async()=>Response.json(Object.fromEntries([...(await posts()).map(p=>[p.id,text(p,p.data.tag)]),...(await notes()).map(({note,tech})=>[note.id,text(note,tech.data.title)])]));
