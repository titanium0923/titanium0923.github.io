import { getCollection, getEntry } from 'astro:content';
import type { Lang } from './i18n';

/** Проекты на нужном языке. Если перевода нет, берётся русский текст. */
export async function getProjects(lang: Lang) {
  const all = await getCollection('projects');
  const translations = lang === 'en' ? await getCollection('projectsEn') : [];
  const items = all.map((entry) => {
    const en = translations.find((e) => e.id === entry.id);
    return {
      id: entry.id,
      ...entry.data,
      title: en?.data.title ?? entry.data.title,
      summary: en?.data.summary ?? entry.data.summary,
      lang: (en ? 'en' : 'ru') as Lang,
      entry: en ?? entry,
    };
  });
  return items.sort(
    (a, b) =>
      Number(b.featured ?? false) - Number(a.featured ?? false) ||
      (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0) ||
      a.title.localeCompare(b.title),
  );
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

export async function getProfile(lang: Lang) {
  const entry = await getEntry('profile', lang);
  if (!entry) throw new Error(`Нет файла src/content/profile/${lang}.yaml`);
  return entry.data;
}

export async function getContacts() {
  const entry = await getEntry('contacts', 'contacts');
  return (entry?.data.links ?? []).filter((l) => l.url) as { label: string; url: string; text?: string }[];
}
