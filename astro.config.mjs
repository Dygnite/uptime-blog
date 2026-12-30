import {defineConfig} from 'astro/config';
import {satteri} from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import {theme} from './src/lib/code-theme.js';
import {langs} from './src/lib/code-langs.js';
// При публикации адрес и папку подставляет GitHub Pages, поэтому свой домен не требует правок кода.
export default defineConfig({
  site:process.env.SITE_URL||'http://localhost:4321',
  base:process.env.BASE_PATH||'/',
  trailingSlash:'always',
  integrations:[sitemap()],
  markdown:{syntaxHighlight:{type:'shiki',excludeLangs:['plaintext']},shikiConfig:{theme,langs:['json',...langs]},processor:satteri({features:{smartPunctuation:false}})},
});
