import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../lib/constants';

// Photos of real prints, each linking to the product it shows
const STRIP: [string, string][] = [
  ['/images/poster/one.webp', 'custom-wall-posters-pack-15'],
  ['/images/polaroid/mainp.webp', 'custom-polaroid-prints-online'],
  ['/images/gift/memory-box.webp', 'personalized-memory-box'],
  ['/images/hero-bg.webp', 'custom-wall-posters-pack-10'],
  ['/images/frame/out.webp', 'custom-photo-frame-chennai'],
  ['/images/t-shirt/couple/only.webp', 'custom-couple-tshirt'],
  ['/images/mag/main.webp', 'custom-luxury-magazine-prints'],
  ['/images/frame/wallposter.webp', 'custom-wall-posters-pack-5'],
];

const nameOf = (id: string) => PRODUCTS.find((p) => p.id === id)?.name;

export default function Hero() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-8 pt-5 md:pt-8 grid lg:grid-cols-[5fr_7fr] gap-6 lg:gap-10 items-center">
      <div>
        <p className="text-brand-yellow text-xs md:text-sm font-bold mb-3">
          Custom Posters, Polaroids, Frames &amp; T-Shirts in Chennai
        </p>
        <h1 className="text-[2.6rem] sm:text-6xl xl:text-7xl leading-[0.9] font-black tracking-tighter italic">
          PRINT WHAT <br /> YOU LOVE.
        </h1>
        <p className="mt-4 text-base text-zinc-300 max-w-md leading-relaxed">
          Pick a product, place your order and send us your photos or idea on WhatsApp.
        </p>
        <div className="mt-5 flex gap-3">
          <a href="#photo-gifts" className="flex-1 sm:flex-none h-12 px-5 rounded-md bg-brand-yellow text-black font-black text-sm flex items-center justify-center gap-2 hover:bg-white transition-colors">
            Photo gifts <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#wall-posters" className="flex-1 sm:flex-none h-12 px-5 rounded-md border border-zinc-600 font-black text-sm flex items-center justify-center hover:border-white transition-colors">
            Wall posters
          </a>
        </div>
      </div>

      <div className="photo-strip -mx-4 md:mx-0 overflow-hidden md:rounded-lg">
        <div className="flex w-max animate-marquee-half">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex" aria-hidden={copy === 1}>
              {STRIP.map(([src, id], i) => (
                <Link key={src} to={`/${id}`} tabIndex={copy ? -1 : undefined} className="block mr-3 w-32 sm:w-40 lg:w-56 aspect-[3/4] lg:aspect-[4/5] overflow-hidden rounded-lg bg-zinc-900">
                  <img
                    src={src}
                    alt={copy ? '' : nameOf(id)}
                    fetchPriority={i < 2 && !copy ? 'high' : 'auto'}
                    className="w-full h-full object-cover"
                  />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
