import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../lib/constants';
import { formatCurrency } from '../lib/utils';
import { useCartStore } from '../store/useCartStore';

/** The newest product, shown large beside the best sellers on the main page. */
export default function NewLaunch({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({ productId: product.id, name: product.name, price: product.price, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section aria-labelledby="new-launch" className="lg:col-span-2 min-w-0 flex flex-col">
      <h2 id="new-launch" className="text-3xl font-black tracking-tighter italic uppercase leading-none mb-5">
        Newly <span className="text-brand-yellow">launched</span>
      </h2>
      <div className="flex-1 flex flex-col rounded-lg overflow-hidden bg-brand-yellow text-black">
        <Link to={`/${product.id}`} className="relative block flex-1 min-h-64 md:min-h-80 lg:min-h-64">
          <img src={product.image} alt={`${product.seoName || product.name} by ARTiE PRINTz`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        </Link>
        <div className="p-4 md:p-5">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-3xl font-black italic tracking-tighter leading-none">{product.name}</h3>
            <p className="text-3xl font-black leading-none">{formatCurrency(product.price)}</p>
          </div>
          <p className="mt-2 font-medium leading-snug">A gift box with a 4-page magazine, 10 polaroids and a photo strip, all made from your photos.</p>
          <button onClick={handleAdd} aria-label={`Add the new ${product.name} to cart`} className="mt-4 w-full h-12 rounded-md bg-black text-white font-black text-sm flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors">
            {added ? <><Check className="w-4 h-4" /> Added</> : <><ShoppingCart className="w-4 h-4" /> Add to cart</>}
          </button>
        </div>
      </div>
    </section>
  );
}
