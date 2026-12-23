import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// On Vercel, fall back to the production domain when VITE_SITE_URL is not set,
// so canonical addresses, link previews and the sitemap always use the live address.
if (!process.env.VITE_SITE_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.VITE_SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
}

export default defineConfig({
  plugins: [react()],
  // Everything in static/ has a content hash in its name, so vercel.json can cache it for a year.
  build: { assetsDir: 'static' },
});
