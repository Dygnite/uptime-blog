/* Доводит HTML из Markdown до вида блога: блоки кода, важная мысль, таблицы для телефона */
const strip=s=>s.replace(/<[^>]*>/g,'');
export const polish=html=>html
  /* Код с указанным языком уже раскрасил Shiki, без языка серыми становятся только комментарии */
  .replace(/<pre[^>]*><code[^>]*>([\s\S]*?)\n?<\/code><\/pre>/g,(_,c)=>`<div class="pre"><pre><code>${c.includes('<span')?c:c.replace(/(^|\s)(# .*)$/gm,'$1<i>$2</i>')}</code></pre></div>`)
  .replace(/<blockquote>\s*<p>([\s\S]*?)<\/p>\s*<\/blockquote>/g,'<p class="key">$1</p>')
  .replace(/<table>([\s\S]*?)<\/table>/g,(all,t)=>{const h=[...t.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(x=>strip(x[1]).trim().replace(/"/g,'&quot;'));if(h.length<3)return all;let i=0;
    return `<table class="stack">${t.replace(/<td/g,()=>`<td data-l="${h[i++%h.length]}"`)}</table>`});
