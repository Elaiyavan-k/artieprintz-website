// Single source of truth for the public URL and business details used in SEO tags.
// To use another domain, change it here, or set VITE_SITE_URL in Vercel (no trailing slash) and redeploy.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.artieprintz.shop').replace(/\/+$/, '');
export const SITE_NAME = 'ARTiE PRINTz';
export const DEFAULT_OG_IMAGE = '/og/default.jpg';
export const INSTAGRAM_URL = 'https://instagram.com/artieprintz.shop';

export const WHATSAPP_DISPLAY = '+91 99622 00444';
export const UPI_ID = '9962200444@pthdfc';

/** Opens a WhatsApp chat with the shop, with the message already typed. */
export const shopWhatsApp = (message: string) => `https://wa.me/919962200444?text=${encodeURIComponent(message)}`;

/** Opens the customer's UPI app with the shop, amount and order number filled in. */
export const upiLink = (amount: number, orderId: number | string) =>
  `upi://pay?pa=${UPI_ID}&pn=ARTiE_PRINTz&am=${amount}&cu=INR&tn=${encodeURIComponent(`Order ${orderId}`)}`;

export const absoluteUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : SITE_URL + encodeURI(path);

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: absoluteUrl('/logo-512.png'),
  image: absoluteUrl(DEFAULT_OG_IMAGE),
  telephone: '+919962200444',
  email: 'artieprintz@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'State', name: 'Tamil Nadu' },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '19:00',
  },
  sameAs: [INSTAGRAM_URL],
};

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
