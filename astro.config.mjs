import { defineConfig } from 'astro/config';
import mockForm from './integrations/mock-form.mjs';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [mockForm()],
});
