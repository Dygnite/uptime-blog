import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
import {kinds} from './lib/forms.js';
/* Раздел «База»: по одному файлу на технологию. tags связывают страницу со статьями, у которых в поле tag есть такое слово */
export const GROUPS=['Контейнеры','Данные и очереди','Система и сеть','Сборка и доставка','Инфраструктура','Наблюдаемость','Трафик и безопасность'];
export const collections={base:defineCollection({
  loader:glob({pattern:'**/[^_]*.md',base:'./src/content/base'}),
  schema:z.object({title:z.string(),lead:z.string(),group:z.enum(GROUPS),order:z.number(),cover:z.enum(kinds),tags:z.array(z.string()).optional()}),
}),notes:defineCollection({
  /* Статьи «Базы»: папка — id технологии из src/content/base, имя файла — адрес */
  loader:glob({pattern:'*/[^_]*.md',base:'./src/content/notes'}),
  schema:z.object({title:z.string(),lead:z.string(),date:z.coerce.date(),cover:z.enum(kinds),order:z.number().default(0),draft:z.boolean().default(false)}),
}),posts:defineCollection({
  loader:glob({pattern:'**/[^_]*.md',base:'./src/content/posts'}),
  schema:z.object({title:z.string(),lead:z.string(),tag:z.string(),topic:z.string(),date:z.coerce.date(),cover:z.enum(kinds),order:z.number().default(0),draft:z.boolean().default(false)}),
})};
