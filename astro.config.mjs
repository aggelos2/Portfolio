import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aggelos-platikostas.gr',
  // Emits /reminders.html rather than /reminders/index.html, so the addresses
  // stay exactly as they were on Framer, with no trailing slash.
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [sitemap()],
});
