// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Адрес сайта. Если репозиторий называется не titanium0923.github.io,
  // а, например, portfolio, раскомментируйте base.
  site: 'https://titanium0923.github.io',
  // base: '/portfolio',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'ru', locales: ['ru', 'en'] },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'ru', locales: { ru: 'ru', en: 'en' } } }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark' }, defaultColor: false },
  },
  vite: { plugins: [tailwindcss()] },
});
