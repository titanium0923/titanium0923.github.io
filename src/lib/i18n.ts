export type Lang = 'ru' | 'en';

export const ui = {
  ru: {
    about: 'Обо мне',
    projects: 'Проекты',
    contacts: 'Контакты',
    skills: 'Навыки',
    menu: 'Разделы сайта',
    skip: 'Перейти к содержанию',
    otherLang: 'English',
    toLight: 'Включить светлую тему',
    toDark: 'Включить тёмную тему',
    'in-progress': 'В работе',
    planned: 'В планах',
    done: 'Готово',
    all: 'Все',
    filter: 'Фильтр по тегам',
    empty: 'Проектов пока нет. Первые появятся здесь скоро.',
    allProjects: 'Все проекты',
    updated: 'Обновлено',
    newTab: 'откроется в новой вкладке',
  },
  en: {
    about: 'About',
    projects: 'Projects',
    contacts: 'Contacts',
    skills: 'Skills',
    menu: 'Site sections',
    skip: 'Skip to content',
    otherLang: 'Русский',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    'in-progress': 'In progress',
    planned: 'Planned',
    done: 'Done',
    all: 'All',
    filter: 'Filter by tag',
    empty: 'No projects yet. The first ones will appear here soon.',
    allProjects: 'All projects',
    updated: 'Updated',
    newTab: 'opens in a new tab',
  },
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Путь к файлу из public или к странице с учётом base. */
export const asset = (path: string) => (/^[a-z]+:/i.test(path) ? path : `${base}/${path.replace(/^\//, '')}`);

/** Адрес страницы на нужном языке. path без начального слэша. */
export const url = (lang: Lang, path = '') => `${base}/${lang === 'en' ? 'en/' : ''}${path}`;

export const formatDate = (date: Date, lang: Lang, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-US', { timeZone: 'UTC', ...opts }).format(date);
