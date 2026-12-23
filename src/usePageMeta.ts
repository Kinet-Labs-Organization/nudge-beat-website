import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { product } from './config';
import { metaFor } from './routes';

const setHead = (selector: string, attr: 'content' | 'href', value: string) =>
  document.head.querySelector(selector)?.setAttribute(attr, value);

/**
 * Keeps the head in step with the page while visitors move around the site.
 * The build already writes these tags into each page's HTML, from src/routes.ts.
 */
export function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, description } = metaFor(pathname);
    document.title = title;
    setHead('meta[name="description"]', 'content', description);
    setHead('meta[property="og:title"]', 'content', title);
    setHead('meta[property="og:description"]', 'content', description);
    if (!product.siteUrl) return;
    const url = product.siteUrl + pathname;
    setHead('link[rel="canonical"]', 'href', url);
    setHead('meta[property="og:url"]', 'content', url);
  }, [pathname]);
}
