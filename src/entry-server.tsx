// Used only at build time by scripts/prerender.js, to write each page's HTML.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';

export { routes, notFound } from './routes';
export { company, product } from './config';
export const siteUrl = import.meta.env.VITE_SITE_URL ?? '';

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
