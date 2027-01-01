import { useState, useMemo } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../lib/constants';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';
import SEO from '../components/SEO';
import NotFound from './NotFound';
import { absoluteUrl, breadcrumbSchema } from '../lib/site';

// Google title/description, page heading and intro text for each category page.
const SEO_METAS: Record<string, { title: string; description: string; heading: [string, string]; intro: string }> = {
  ALL: {
    title: 'Shop Custom Posters, Polaroids, Frames & Tees | ARTiE PRINTz',
    description: 'Browse all ARTiE PRINTz products: custom wall posters, polaroid prints, photo frames, magazines, T-shirts, memory boxes and calendars. Delivery across Tamil Nadu.',
    heading: ['The', 'Shop'],
    intro: 'High-quality prints and custom streetwear, printed in Chennai and delivered across Tamil Nadu.',
  },
  POSTER: {
    title: 'Custom Wall Posters Online – A5, A4, A3 Packs | ARTiE PRINTz',
    description: 'Print your own wall posters from ₹49. Anime, movie, music or personal photos in A5, A4 and A3, single or in packs of 3, 5, 10 and 15. Tamil Nadu delivery.',
    heading: ['Custom Wall', 'Posters'],
    intro: 'Send us any image and we print it as a wall poster in A5, A4 or A3. Buy a single poster or save with packs of 3, 5, 10 and 15 for a full wall gallery. Every poster is printed to order in Chennai and delivered across Tamil Nadu.',
  },
  POLAROID: {
    title: 'Custom Polaroid Photo Prints Online | ARTiE PRINTz',
    description: 'Turn phone photos into polaroid style prints. Packs of 10, 15, 20 or 30 photos from ₹150, printed in Chennai with delivery across Tamil Nadu.',
    heading: ['Custom Polaroid', 'Prints'],
    intro: 'Turn the photos on your phone into classic polaroid style prints. Choose a pack of 10, 15, 20 or 30, send your pictures on WhatsApp, and we print and deliver them across Tamil Nadu.',
  },
  TSHIRT: {
    title: 'Custom T-Shirt Printing – Oversized & Acid Wash | ARTiE PRINTz',
    description: 'Custom printed cotton T-shirts from ₹499 in normal, oversized and acid wash fits, sizes S to XXL. Send your design on WhatsApp. Tamil Nadu delivery.',
    heading: ['Custom Printed', 'T-Shirts'],
    intro: 'Heavyweight cotton tees printed with your own design. Pick a normal, oversized or acid washed fit in sizes S to XXL, then finalise the artwork with us on WhatsApp before we print.',
  },
  FRAME: {
    title: 'Custom Photo Frames in Chennai – A5, A4, A3 | ARTiE PRINTz',
    description: 'Custom photo frames in A5, A4 and A3 from ₹299. Send your photos on WhatsApp and get them printed and framed in Chennai, with Tamil Nadu delivery.',
    heading: ['Custom Photo', 'Frames'],
    intro: 'Your photos, printed and framed in A5, A4 or A3. A simple personalised gift for birthdays, anniversaries and friends, made in Chennai and delivered across Tamil Nadu.',
  },
  MAGAZINE: {
    title: 'Personalized Photo Magazine Printing | ARTiE PRINTz',
    description: 'Turn your memories into a personalized magazine with 4, 8 or 12 pages, from ₹299. Designed with you on WhatsApp, with delivery across Tamil Nadu.',
    heading: ['Personalized', 'Magazines'],
    intro: 'Your story, designed and printed like a real magazine. Choose 4, 8 or 12 pages, share your photos on WhatsApp and we take care of the layout with you.',
  },
  GIFT: {
    title: 'Personalized Gifts – Memory Box & Calendar | ARTiE PRINTz',
    description: 'Personalized photo gifts from Chennai: Memory Box combo at ₹399 and 12-month photo calendar at ₹299, made from your photos. Tamil Nadu delivery.',
    heading: ['Personalized', 'Gifts'],
    intro: 'Gifts made from your own photos. Pick the Memory Box with a magazine, polaroids and a photo strip, or a calendar with a photo for every month. Send your pictures on WhatsApp and we print them in Chennai.',
  },
};

export default function Shop() {
  const { category: slug } = useParams();
  const [searchParams] = useSearchParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  const selectedCategory = category?.id || 'ALL';
  const categoryProducts = PRODUCTS.filter((p) => !category || p.category === category.id);
  const [searchQuery, setSearchQuery] = useState('');

  // One group per product type, in the order of CATEGORIES
  const groups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATEGORIES.filter((c) => selectedCategory === 'ALL' || c.id === selectedCategory)
      .map((c) => ({
        ...c,
        products: PRODUCTS.filter((p) =>
          p.category === c.id &&
          [p.name, p.description, p.seoName, c.label].some((text) => text?.toLowerCase().includes(query))
        ),
      }))
      .filter((c) => c.products.length > 0);
  }, [selectedCategory, searchQuery]);

  const currentSEO = SEO_METAS[selectedCategory];
  const categoryPath = category ? `/shop/${category.slug}` : '/shop';
  const schema = [
    breadcrumbSchema([
      { name: 'Shop', path: '/shop' },
      ...(category ? [{ name: category.label, path: categoryPath }] : []),
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: categoryProducts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: absoluteUrl(`/${p.id}`),
      })),
    },
  ];

  // Old links used /shop?category=POSTER
  const legacyCategory = CATEGORIES.find((c) => c.id === searchParams.get('category'));
  if (legacyCategory) return <Navigate to={`/shop/${legacyCategory.slug}`} replace />;
  if (slug && !category) return <NotFound />;

  return (
    <div className="bg-[#080808] min-h-screen">
      <SEO
        title={currentSEO.title}
        description={currentSEO.description}
        canonical={categoryPath}
        noindex={categoryProducts.length === 0}
        schema={schema}
      />
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-20">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none italic uppercase">{currentSEO.heading[0]} <span className="text-brand-yellow">{currentSEO.heading[1]}</span></h1>
            <p className="mt-3 text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl">{currentSEO.intro}</p>
          </div>
          <div className="relative md:w-72 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 rounded-md bg-zinc-900 border border-zinc-700 pl-10 pr-3 text-base focus:outline-none focus:border-brand-yellow placeholder:text-zinc-400"
            />
          </div>
        </header>

        <nav aria-label="Product types" className="sticky top-16 z-30 bg-[#080808] -mx-4 md:mx-0 px-4 md:px-0 py-3 mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          {[{ id: 'ALL', label: 'All products', to: '/shop' }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.label, to: `/shop/${c.slug}` }))].map((c) => (
            <Link
              key={c.id}
              to={c.to}
              aria-current={selectedCategory === c.id ? 'page' : undefined}
              className={`shrink-0 h-11 px-4 rounded-md flex items-center text-sm font-bold border transition-colors ${
                selectedCategory === c.id ? 'bg-brand-yellow text-black border-brand-yellow' : 'border-zinc-700 text-zinc-200 hover:border-white'
              }`}
            >
              {c.label}
            </Link>
          ))}
        </nav>

        {groups.length > 0 ? (
          // Small groups sit side by side; larger ones take a full row
          <div className="product-grid mt-6 !gap-y-12">
            {groups.map((group, g) => {
              const span = group.products.length === 1 ? '' : group.products.length === 2 ? 'col-span-2' : 'col-span-full';
              const columns = group.products.length === 1 ? 'grid' : group.products.length === 2 ? 'grid grid-cols-2 gap-3 md:gap-5' : 'product-grid';
              return (
                <section key={group.id} className={`min-w-0 ${span}`}>
                  {!category && <h2 className="text-xl md:text-3xl font-black tracking-tighter italic uppercase mb-4 pb-2 border-b border-zinc-700">{group.label}</h2>}
                  <div className={columns}>
                    {group.products.map((p, i) => <ProductCard key={p.id} product={p} eager={g === 0 && i < 4} />)}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-2xl font-black italic mb-6">No products found</p>
            <button onClick={() => setSearchQuery('')} className="h-12 px-6 rounded-md bg-white text-black font-black text-sm">Clear search</button>
          </div>
        )}
      </div>
    </div>
  );
}
