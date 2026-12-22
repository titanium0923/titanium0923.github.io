import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Пустое поле («» или ничего после двоеточия) считается незаполненным.
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), schema.optional());

const list = <T extends z.ZodType>(item: T) =>
  z.preprocess((v) => v ?? [], z.array(item));

const image = z
  .string()
  .refine((v) => /^https?:\/\//.test(v) || existsSync(join(process.cwd(), 'public', v)), {
    error: 'Картинка не найдена. Положите файл в public/images и укажите путь вида /images/файл.jpg',
  });

const link = z.object({ label: z.string(), url: optional(z.string()) });

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string({ error: 'Укажите название проекта (title)' }),
    summary: z.string({ error: 'Укажите короткое описание (summary)' }),
    status: z.enum(['in-progress', 'planned', 'done'], {
      error: 'status должен быть in-progress, planned или done',
    }),
    tags: list(z.string()),
    cover: optional(image),
    date: optional(z.coerce.date()),
    featured: optional(z.boolean()),
    links: list(link),
  }),
});

const projectsEn = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects-en' }),
  schema: z.object({ title: z.string(), summary: z.string() }),
});

const profile = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    about: z.string(),
    photo: optional(image),
    skills: list(z.object({ group: z.string(), items: list(z.string()) })),
  }),
});

const contacts = defineCollection({
  loader: glob({ pattern: 'contacts.yaml', base: './src/content' }),
  schema: z.object({ links: list(link.extend({ text: optional(z.string()) })) }),
});

export const collections = { projects, projectsEn, profile, contacts };
