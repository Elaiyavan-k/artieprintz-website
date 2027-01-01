// Used only at build time by scripts/prerender.mjs to turn each public page into static HTML.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { CATEGORIES, PRODUCTS } from './lib/constants';

export { SITE_URL } from './lib/site';

const stocked = CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id));

/** Pages that go in the sitemap. New products and categories are picked up automatically. */
export const publicRoutes = [
  '/',
  '/shop',
  ...stocked.map((c) => `/shop/${c.slug}`),
  ...PRODUCTS.map((p) => `/${p.id}`),
  '/commercial',
  '/how-to-order',
  '/faq',
  '/about',
  '/shipping',
  '/policies',
];

/** Served, but kept out of search results. */
export const privateRoutes = [
  ...CATEGORIES.filter((c) => !stocked.includes(c)).map((c) => `/shop/${c.slug}`),
  '/cart',
  '/wishlist',
  '/checkout',
  '/success',
];

export const productImages = [...new Set([
  ...PRODUCTS.flatMap((p) => [p.image, ...(p.images || []), ...(p.ogImage ? [p.ogImage] : [])]),
  ...CATEGORIES.map((c) => c.image),
])];

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
