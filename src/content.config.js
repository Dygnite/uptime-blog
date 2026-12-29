import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
import {kinds} from './lib/forms.js';
/* Раздел «База»: по одному файлу на технологию. tags связывают страницу со статьями, у которых в поле tag есть такое слово */
export const GROUPS=['Система и сеть','Контейнеры','Сборка и доставка','Инфраструктура','Наблюдаемость','Данные и очереди','Трафик и безопасность'];
export const collections={base:defineCollection({
  loader:glob({pattern:'**/[^_]*.md',base:'./src/content/base'}),
  schema:z.object({title:z.string(),lead:z.string(),group:z.enum(GROUPS),order:z.number(),cover:z.enum(kinds),tags:z.array(z.string()).optional()}),
}),posts:defineCollection({
  loader:glob({pattern:'**/[^_]*.md',base:'./src/content/posts'}),
  schema:z.object({title:z.string(),lead:z.string(),tag:z.string(),topic:z.string(),date:z.coerce.date(),cover:z.enum(kinds),order:z.number().default(0),draft:z.boolean().default(false)}),
})};
