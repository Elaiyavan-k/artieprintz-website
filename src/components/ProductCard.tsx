import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, Heart, Share2, ShoppingCart } from 'lucide-react';
import { Product } from '../lib/constants';
import { cn, formatCurrency, priceFor } from '../lib/utils';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import ShareModal from './ShareModal';

interface ProductCardProps {
  product: Product;
  /** Set for cards visible without scrolling. */
  eager?: boolean;
}

/** A product that can be ordered straight from the list: pick the size, add to cart. */
export default function ProductCard({ product, eager = false }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [choice, setChoice] = useState({
    option: product.options?.[0],
    variant: product.variants?.[0],
    size: product.sizes?.[0],
  });
  const price = priceFor(product, choice);

  const pickers = [
    { key: 'option', label: 'Option', values: product.options },
    { key: 'variant', label: 'Style', values: product.variants },
    { key: 'size', label: 'Size', values: product.sizes },
  ] as const;

  const handleAdd = () => {
    addItem({ productId: product.id, name: product.name, price, image: product.image, ...choice });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const iconButton = 'w-10 h-11 flex items-center justify-center text-zinc-300 hover:text-white transition-colors';

  return (
    <div className="group flex flex-col min-w-0">
      <Link to={`/${product.id}`} className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-zinc-900">
        <img
          src={product.image}
          alt={`${product.seoName || product.name} by ARTiE PRINTz`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className={cn('absolute top-2 left-2 rounded px-2 py-1 text-xs font-black text-black', product.badge === 'New' ? 'bg-brand-yellow' : 'bg-white')}>
            {product.badge}
          </span>
        )}
      </Link>

      <h3 className="mt-3 text-sm md:text-base font-bold leading-tight line-clamp-2 min-h-[2.5em] md:min-h-0">
        <Link to={`/${product.id}`} className="hover:text-brand-yellow transition-colors">{product.name}</Link>
      </h3>
      <div className="flex items-center justify-between">
        <p className="text-xl font-black">{formatCurrency(price)}</p>
        <div className="flex -mr-2">
          <button
            onClick={() => toggleItem({ id: product.id, name: product.name, price: product.price, image: product.image })}
            aria-label={`${inWishlist ? 'Remove' : 'Save'} ${product.name} ${inWishlist ? 'from' : 'to'} wishlist`}
            className={iconButton}
          >
            <Heart className={cn('w-[18px] h-[18px]', inWishlist && 'fill-brand-accent text-brand-accent')} />
          </button>
          <button onClick={() => setIsShareModalOpen(true)} aria-label={`Share ${product.name}`} className={iconButton}>
            <Share2 className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>

      <div className="mb-2 space-y-2">
        {pickers.map(({ key, label, values }) => values && (
          <div key={key} className="relative">
            <select
              value={choice[key]}
              onChange={(e) => setChoice({ ...choice, [key]: e.target.value })}
              aria-label={`${label} for ${product.name}`}
              className="w-full h-11 appearance-none rounded-md bg-zinc-900 border border-zinc-700 pl-3 pr-8 text-base md:text-sm text-white focus:outline-none focus:border-brand-yellow"
            >
              {values.map((v) => <option key={v} value={v}>{key === 'size' && v.length <= 3 && !product.priceMap?.[v] ? `Size ${v}` : v}</option>)}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400" />
          </div>
        ))}
      </div>

      <button
        onClick={handleAdd}
        aria-label={`Add ${product.name} to cart`}
        className={cn(
          'mt-auto w-full h-11 rounded-md font-black text-sm flex items-center justify-center gap-2 text-black transition-colors active:scale-[0.98]',
          added ? 'bg-white' : 'bg-brand-yellow hover:bg-white'
        )}
      >
        {added ? <><Check className="w-4 h-4" /> Added</> : <><ShoppingCart className="w-4 h-4" /> Add to cart</>}
      </button>

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        productName={product.name}
        productId={product.id}
      />
    </div>
  );
}
