import rss from '@astrojs/rss';
import {posts,postUrl,NAME,ABOUT,url} from '../lib/site.js';
export const GET=async({site})=>rss({title:NAME,description:ABOUT,site:new URL(url(''),site),customData:'<language>ru</language>',
  items:(await posts()).map(p=>({title:p.data.title,description:p.data.lead,pubDate:p.data.date,categories:[p.data.topic,p.data.tag],link:new URL(postUrl(p.id),site).href}))});
