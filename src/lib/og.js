/* Картинка 1200×630 для соцсетей: обложка статьи и её заголовок. Буквы превращаются в контуры, поэтому шрифты на сервере не нужны */
import fs from 'node:fs';
import path from 'node:path';
import * as opentype from 'opentype.js';
import wawoff2 from 'wawoff2';
import sharp from 'sharp';
import {forms,kinds} from './forms.js';
const parse=opentype.parse??opentype.default.parse;
/* По одному шрифту: распаковщик отдаёт общий буфер, поэтому результат сразу копируем */
const load=async(pkg,w)=>{const out=[];for(const s of ['cyrillic','latin','latin-ext'])out.push(parse(Uint8Array.from(await wawoff2.decompress(fs.readFileSync(path.resolve(`node_modules/@fontsource/${pkg}/files/${pkg}-${s}-${w}-normal.woff2`)))).buffer));return out};
let H,T;
const glyph=(fonts,c)=>{for(const f of fonts)if(f.charToGlyphIndex(c)>0)return[f,f.charToGlyph(c)];return[fonts[0],fonts[0].charToGlyph(' ')]};
const width=(fonts,s,z)=>[...s].reduce((w,c)=>{const[f,g]=glyph(fonts,c);return w+g.advanceWidth*z/f.unitsPerEm},0);
const line=(fonts,s,x,y,z)=>{let d='';for(const c of s){const[f,g]=glyph(fonts,c);d+=g.getPath(x,y,z).toPathData(2);x+=g.advanceWidth*z/f.unitsPerEm}return d};
const wrap=(s,z,max)=>{const out=[''];for(const w of s.split(' ')){const t=out.at(-1)?out.at(-1)+' '+w:w;if(out.at(-1)&&width(H,t,z)>max)out.push(w);else out[out.length-1]=t}return out};
export async function picture({title,tag,cover}){
  H??=await load('unbounded',300);T??=await load('onest',400);
  let z=54,rows=wrap(title,z,1060);while((rows.length>3||rows.some(r=>width(H,r,z)>1060))&&z>30)rows=wrap(title,z-=2,1060);
  const t=kinds.indexOf(cover)*3+1,f=forms[cover],W=1200,h=290;let d='',dots='';
  for(let i=0;i<34;i++){const k=i/33*2-1;for(let j=0;j<=90;j++){const u=j/90;d+=`${j?'L':'M'}${(u*W).toFixed(1)} ${(h/2+f(u,k,t)*h*.42).toFixed(1)}`}}
  for(let i=0;i<7;i++){const u=(i*.382+t*(.05+i%3*.018))%1,k=((i*.618)%1)*2-1;dots+=`<circle cx="${u*W}" cy="${h/2+f(u,k,t)*h*.42}" r="6"/>`}
  const step=z*1.18,top=h+56+z*.8;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#faf9f5"/><rect width="1200" height="${h}" fill="#f0eee6"/><path d="${d}" fill="none" stroke="#141413" stroke-opacity=".5" stroke-width="1.4"/><g fill="#d97757">${dots}</g><path fill="#141413" d="${rows.map((r,i)=>line(H,r,70,top+i*step,z)).join('')}"/><path fill="#5e5d59" d="${line(T,tag?`Аптайм · ${tag}`:'Александр Дьяченко',70,582,28)}"/></svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}
