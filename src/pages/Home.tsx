import type { ReactNode } from 'react';
import { ArrowRight, MessageCircle, Package, ShoppingCart, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import NewLaunch from '../components/NewLaunch';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';
import { BEST_SELLER_IDS, CATEGORIES, NEW_LAUNCH_ID, PRODUCTS, type Category } from '../lib/constants';
import { businessSchema, SITE_NAME, SITE_URL } from '../lib/site';

const homeSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'Artie Printz',
    url: `${SITE_URL}/`,
  },
  businessSchema,
];

const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
const newLaunch = byId(NEW_LAUNCH_ID);
const bestSellers = BEST_SELLER_IDS.map(byId).filter((p) => p !== undefined);

// Every product is on the main page. New products appear in their section automatically.
const SECTIONS: { id: string; eyebrow: string; title: ReactNode; categories: Category[]; more: [string, string] }[] = [
  {
    id: 'photo-gifts',
    eyebrow: 'Your photos, printed',
    title: <>Gift your <span className="text-brand-yellow">memories</span></>,
    categories: ['GIFT', 'POLAROID', 'FRAME', 'MAGAZINE'],
    more: ['All gifts', '/shop/gifts'],
  },
  {
    id: 'wall-posters',
    eyebrow: 'Singles and packs, any image',
    title: <>Wall <span className="text-brand-yellow">posters</span></>,
    categories: ['POSTER'],
    more: ['All posters', '/shop/posters'],
  },
  {
    id: 't-shirts',
    eyebrow: 'Your design on heavy cotton',
    title: <>Custom <span className="text-brand-yellow">T-shirts</span></>,
    categories: ['TSHIRT'],
    more: ['All T-shirts', '/shop/t-shirts'],
  },
];

const STEPS = [
  { icon: ShoppingCart, title: 'Add to cart', text: 'Pick your products and sizes.' },
  { icon: ClipboardList, title: 'Place your order', text: 'Delivery or pick up. Then pay by UPI.' },
  { icon: MessageCircle, title: 'Chat on WhatsApp', text: 'We confirm your order. Send your photos or idea.' },
  { icon: Package, title: 'We print it', text: 'Delivered in Tamil Nadu, or pick it up.' },
];

export default function Home() {
  return (
    <div className="pb-16">
      <SEO
        title="Custom Posters, Polaroids, Frames & T-Shirts in Chennai | ARTiE PRINTz"
        description="Custom wall posters from ₹49, polaroids, frames, tees, memory boxes and photo calendars, printed in Chennai with delivery across Tamil Nadu."
        schema={homeSchema}
      />
      <Hero />

      <nav aria-label="Product types" className="max-w-[1400px] mx-auto px-4 md:px-8 mt-8 md:mt-10">
        <ul className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <Link to={`/shop/${cat.slug}`} className="flex flex-col md:flex-row items-center gap-2 md:gap-3 p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 transition-colors text-center md:text-left">
                <img src={cat.image} alt="" loading="lazy" className="w-14 h-14 rounded-md object-cover" />
                <span className="text-sm font-bold leading-tight">{cat.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-10 md:pt-14 grid grid-cols-1 lg:grid-cols-5 gap-x-5 gap-y-12">
        {newLaunch && <NewLaunch product={newLaunch} />}
        <section aria-labelledby="best-selling" className="lg:col-span-3 min-w-0">
          <h2 id="best-selling" className="text-3xl font-black tracking-tighter italic uppercase leading-none mb-5">
            Best <span className="text-brand-yellow">selling</span>
          </h2>
          <div className="product-grid product-grid-3">
            {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
            <Link to="/shop" className="md:hidden rounded-lg border border-zinc-700 flex flex-col items-center justify-center gap-3 p-4 text-center font-black text-lg leading-tight hover:border-brand-yellow">
              Open the shop <ArrowRight className="w-6 h-6 text-brand-yellow" />
            </Link>
          </div>
        </section>
      </div>

      {SECTIONS.map((section, s) => {
        const products = section.categories.flatMap((c) => PRODUCTS.filter((p) => p.category === c));
        return (
          <section key={section.id} id={section.id} className="max-w-[1400px] mx-auto px-4 md:px-8 pt-12 md:pt-16 scroll-mt-16">
            <div className="flex items-end justify-between gap-4 mb-5 md:mb-7">
              <div>
                <p className="text-sm text-zinc-400 font-medium mb-1">{section.eyebrow}</p>
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter italic uppercase leading-none">{section.title}</h2>
              </div>
              <Link to={section.more[1]} className="shrink-0 text-sm font-bold underline underline-offset-4 hover:text-brand-yellow">{section.more[0]}</Link>
            </div>
            <div className="product-grid">
              {products.map((p, i) => <ProductCard key={p.id} product={p} eager={s === 0 && i < 2} />)}
              {/* Fills the empty last cell on phones and tablets */}
              {products.length % 2 === 1 && (
                <Link to="/shop" className="lg:hidden rounded-lg border border-zinc-700 flex flex-col items-center justify-center gap-3 p-4 text-center font-black text-lg leading-tight hover:border-brand-yellow">
                  See everything <ArrowRight className="w-6 h-6 text-brand-yellow" />
                </Link>
              )}
            </div>
          </section>
        );
      })}

      <section id="how-to-order" className="max-w-[1400px] mx-auto px-4 md:px-8 pt-14 md:pt-20">
        <div className="flex items-end justify-between gap-4 mb-5">
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter italic uppercase">How to order</h2>
          <Link to="/how-to-order" className="shrink-0 text-sm font-bold underline underline-offset-4 hover:text-brand-yellow">Full guide</Link>
        </div>
        <ol className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 border-t border-zinc-800 pt-6">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col sm:flex-row gap-3">
              <Icon className="w-6 h-6 shrink-0 text-brand-yellow" />
              <div>
                <h3 className="font-bold text-base">{title}</h3>
                <p className="text-sm text-zinc-400 leading-snug mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-lg bg-zinc-900 p-5 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-bold text-lg leading-snug">Need bulk orders or commercial printing for your business?</p>
          <Link to="/commercial" className="shrink-0 h-12 px-6 rounded-md bg-white text-black font-black text-sm flex items-center justify-center hover:bg-brand-yellow transition-colors">Get a bulk quote</Link>
        </div>
      </section>
    </div>
  );
}
