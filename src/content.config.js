import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
import {kinds} from './lib/forms.js';
export const collections={posts:defineCollection({
  loader:glob({pattern:'**/[^_]*.md',base:'./src/content/posts'}),
  schema:z.object({title:z.string(),lead:z.string(),tag:z.string(),topic:z.string(),date:z.coerce.date(),cover:z.enum(kinds),order:z.number().default(0),draft:z.boolean().default(false)}),
})};
