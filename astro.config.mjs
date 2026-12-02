import { defineConfig } from 'astro/config';
import mockForm from './integrations/mock-form.mjs';

// PUBLIC_BASE_PATH: ex. "/nome-do-repo/" no GitHub Pages de projeto; vazio em domínio próprio.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321',
  base: process.env.PUBLIC_BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [mockForm()],
});
