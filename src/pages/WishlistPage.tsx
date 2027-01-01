import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../lib/constants';
import { useWishlistStore } from '../store/useWishlistStore';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();
  const products = PRODUCTS.filter((p) => items.some((i) => i.id === p.id));

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-20 min-h-[70vh]">
      <div className="flex items-end justify-between gap-4 mb-8">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none italic uppercase">Your <span className="text-brand-yellow">wishlist</span></h1>
        {products.length > 0 && (
          <button onClick={clearWishlist} className="shrink-0 h-11 text-sm font-bold underline underline-offset-4 hover:text-brand-yellow">Clear all</button>
        )}
      </div>
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="text-center py-20">
          <Heart className="w-10 h-10 text-zinc-500 mx-auto mb-5" />
          <p className="text-zinc-300 text-base mb-6">Tap the heart on a product to save it here.</p>
          <Link to="/shop" className="inline-flex h-12 px-6 items-center rounded-md bg-brand-yellow text-black font-black text-sm hover:bg-white">See all products</Link>
        </div>
      )}
    </div>
  );
}
