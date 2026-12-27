import {defineConfig} from 'astro/config';
import {satteri} from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
// При публикации адрес и папку подставляет GitHub Pages, поэтому свой домен не требует правок кода.
export default defineConfig({
  site:process.env.SITE_URL||'http://localhost:4321',
  base:process.env.BASE_PATH||'/',
  trailingSlash:'always',
  integrations:[sitemap()],
  markdown:{syntaxHighlight:false,processor:satteri({features:{smartPunctuation:false}})},
});
