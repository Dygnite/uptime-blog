import {url} from '../lib/site.js';
export const GET=({site})=>new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(url('sitemap-index.xml'),site).href}\n`);
