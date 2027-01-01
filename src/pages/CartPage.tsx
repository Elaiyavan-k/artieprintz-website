import { DELIVERY_FEE } from '../lib/constants';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCartStore } from '../store/useCartStore';
import { usePromoStore } from '../store/usePromoStore';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, Minus, Plus, Tag, Check } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCartStore();
  const { code: appliedCode, discount, setPromo, clearPromo } = usePromoStore();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');

  const subtotal = total();
  const finalTotal = Math.max(0, subtotal + DELIVERY_FEE - discount);

  useEffect(() => {
    if (appliedCode && subtotal < 250) {
      clearPromo();
      setPromoError('Promo code removed: cart total dropped below ₹250.');
    }
  }, [subtotal, appliedCode, clearPromo]);

  const applyPromoCode = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === 'FOLLOW50') {
      if (subtotal >= 250) {
        setPromo('FOLLOW50', 50);
        setPromoError('');
        setPromoCode('');
      } else {
        setPromoError('Promo code applies only for orders over ₹250.');
      }
    } else {
      setPromoError('INVALID PROMO CODE');
    }
  };

  const removePromoCode = () => {
    clearPromo();
    setPromoCode('');
    setPromoError('');
  };

  // Suggestion Logic: Group single posters by size
  const singlePostersBySize = items.reduce((acc: Record<string, number>, item) => {
    if (item.productId === 'anime-posters-naruto') {
      acc[item.size || 'default'] = (acc[item.size || 'default'] || 0) + item.quantity;
    }
    return acc;
  }, {});

  const suggestions = Object.entries(singlePostersBySize)
    .filter(([_, qty]) => qty >= 3)
    .map(([size, qty]) => ({
      size,
      qty,
      target: qty >= 15 ? '15 WALL POSTER PACK' : qty >= 10 ? '10 WALL POSTER PACK' : qty >= 5 ? '5 WALL POSTER PACK' : '3 WALL POSTER PACK'
    }));

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-8 md:pt-14 px-4 md:px-10 max-w-[1400px] mx-auto text-center bg-[#080808]">
         <ShoppingBag className="w-20 h-20 mx-auto mb-10 text-brand-accent opacity-20" />
         <h1 className="text-4xl md:text-6xl font-black tracking-tighter italic mb-8 uppercase text-white">YOUR CART IS EMPTY</h1>
         <p className="text-zinc-300 text-base mb-16 max-w-sm mx-auto font-medium tracking-tight">You haven't added anything to your cart yet. Browse our shop to find something you like.</p>
         <Link to="/shop" className="bg-white text-black px-12 py-6 text-sm font-black uppercase tracking-wide inline-block hover:bg-brand-accent hover:text-white transition-all transform hover:-translate-y-1 italic cursor-pointer">
            Start Shopping
         </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-6 md:pt-10 px-4 md:px-10 bg-[#080808] pb-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-10 gap-4">
           <div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase text-white">YOUR <span className="text-brand-yellow">CART</span></h1>
              <p className="text-zinc-300 text-sm uppercase tracking-wider font-medium">{items.length} {items.length === 1 ? "item" : "items"} in your cart</p>
           </div>
           <Link to="/shop" className="text-xs font-black uppercase tracking-wide flex items-center text-zinc-300 hover:text-white transition-colors border border-zinc-700 px-6 py-3 cursor-pointer">
              <ArrowLeft className="w-3 h-3 mr-2" /> Continue Shopping
           </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-8 space-y-3">
             {/* Dynamic Suggestions */}
             {suggestions.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-8 border border-brand-accent/40 bg-brand-accent/5 mb-8"
                >
                  <div className="flex items-center space-x-4 mb-4">
                     <div className="px-3 py-1 bg-brand-accent text-white text-xs font-black uppercase tracking-widest italic">Deal Alert</div>
                     <p className="text-xs text-brand-accent uppercase font-black tracking-widest italic">Smart Saving Recommended</p>
                  </div>
                  {suggestions.map((s, i) => (
                    <p key={i} className="text-zinc-300 text-sm font-medium italic leading-relaxed">
                      You have {s.qty} single {s.size} posters. Save more by switching to the <span className="text-white font-bold">{s.target}</span>. 
                      Every poster in the pack is a <span className="text-brand-accent">custom wall poster</span>.
                    </p>
                  ))}
                </motion.div>
             )}

             <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-start gap-3 md:gap-6 p-3 md:p-5 rounded-lg border border-zinc-800 bg-zinc-900/30 group relative overflow-hidden"
                  >
                     <div className="w-20 md:w-28 shrink-0 aspect-[4/5] overflow-hidden rounded-md bg-zinc-900">
                        <img src={item.image} className="w-full h-full object-cover transition-all duration-1000" alt={item.name} />
                     </div>
                     
                     <div className="flex-1 min-w-0">
                        <h3 className="text-base md:text-xl font-bold leading-tight text-white">{item.name}</h3>
                        <div className="mt-1 flex flex-wrap gap-x-3 text-sm text-zinc-400">
                           {item.size && <div>Size: <span className="text-white italic">{item.size}{item.customSize ? ` (${item.customSize})` : ''}</span></div>}
                           {item.variant && <div>Style: <span className="text-white italic">{item.variant}</span></div>}
                           {item.option && <div>Options: <span className="text-white italic">{item.option}</span></div>}
                        </div>
                        
                        <div className="mt-3 flex items-center gap-4">
                           <div className="flex items-center rounded-md border border-zinc-700 bg-[#080808]">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Fewer" className="w-11 h-11 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"><Minus className="w-3 h-3" /></button>
                              <span className="text-sm font-black w-5 text-center text-white">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="More" className="w-11 h-11 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"><Plus className="w-3 h-3" /></button>
                           </div>
                           <button 
                             onClick={() => removeItem(item.id)}
                             aria-label={`Remove ${item.name}`}
                             className="h-11 text-zinc-400 hover:text-brand-accent transition-colors flex items-center space-x-2 text-xs uppercase font-bold tracking-widest cursor-pointer"
                           >
                              <Trash2 className="w-4 h-4" />
                              <span className="hidden sm:inline">Remove</span>
                           </button>
                        </div>
                     </div>
                     
                     <div className="shrink-0 text-base md:text-xl text-white font-black">
                        {formatCurrency(item.price * item.quantity)}
                     </div>
                  </motion.div>
                ))}
             </AnimatePresence>
          </div>

          <div className="lg:col-span-4">
             <div className="bg-zinc-900 border border-zinc-800 p-5 md:p-7 rounded-lg lg:sticky top-24 shadow-2xl">
                <div className="text-brand-accent text-xs font-black uppercase tracking-wider mb-4">Order Summary</div>
                <h3 className="text-2xl font-black italic uppercase mb-5 border-b border-zinc-800 pb-4 text-white">Order Total</h3>
                
                <div className="space-y-4 text-sm uppercase tracking-[0.2em] font-bold">
                   <div className="flex justify-between text-zinc-400">
                      <span>Subtotal</span>
                      <span className="font-mono text-white">{formatCurrency(subtotal)}</span>
                   </div>
                   <div className="flex justify-between text-zinc-400">
                      <span>Delivery</span>
                      <span className="font-mono text-white">{formatCurrency(DELIVERY_FEE)}</span>
                   </div>
                   <p className="text-sm font-medium normal-case tracking-normal text-zinc-400">Pick up is free. You choose on the next page.</p>
                   {discount > 0 && (
                     <div className="flex justify-between text-brand-accent italic">
                        <span>Discount ({appliedCode})</span>
                        <span className="font-mono">-{formatCurrency(discount)}</span>
                     </div>
                   )}

                   <div className="pt-2">
                      {appliedCode ? (
                        <div className="flex items-center justify-between bg-brand-accent/10 border border-brand-accent/40 px-4 py-3">
                          <div className="flex items-center space-x-2 text-brand-accent">
                             <Check className="w-4 h-4" />
                             <span className="text-xs font-black uppercase tracking-[0.2em] italic">{appliedCode} applied</span>
                          </div>
                          <button
                            onClick={removePromoCode}
                            className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors italic"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="flex space-x-2">
                             <div className="relative flex-1">
                                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-400" />
                                <input
                                  type="text"
                                  value={promoCode}
                                  onChange={(e) => setPromoCode(e.target.value)}
                                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); applyPromoCode(); } }}
                                  placeholder="PROMO CODE"
                                  className="w-full bg-black border border-zinc-800 pl-9 pr-3 py-3 text-xs uppercase tracking-[0.2em] font-bold focus:outline-none focus:border-brand-accent transition-all text-white placeholder:text-zinc-700"
                                />
                             </div>
                             <button
                               type="button"
                               onClick={applyPromoCode}
                               className="bg-white text-black px-5 py-3 text-xs font-black uppercase tracking-[0.2em] hover:bg-brand-accent hover:text-white transition-all italic"
                             >
                               Apply
                             </button>
                          </div>
                          {promoError && <p className="text-xs text-red-500 mt-2 font-black tracking-widest italic">{promoError}</p>}
                        </>
                      )}
                   </div>

                   <div className="pt-5 border-t border-zinc-800 flex flex-col gap-4">
                      <div className="flex justify-between items-end">
                        <span className="text-zinc-300">Order Total</span>
                        <span className="text-3xl font-black text-brand-yellow">{formatCurrency(finalTotal)}</span>
                      </div>
                   </div>
                </div>
                
                <button 
                  onClick={() => navigate('/checkout')}
                  className="hidden lg:flex w-full rounded-md bg-brand-yellow text-black h-14 mt-6 text-sm font-black uppercase tracking-wide hover:bg-white transition-colors items-center justify-center space-x-3 italic cursor-pointer"
                >
                   <span>Proceed to Checkout</span>
                   <ArrowRight className="w-5 h-5" />
                </button>

                {/* Mobile Sticky Checkout Button */}
                <div className="lg:hidden fixed bottom-0 left-0 right-0 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[#080808] border-t border-zinc-800 z-40">
                   <button
                     onClick={() => navigate('/checkout')}
                     className="w-full rounded-md bg-brand-yellow text-black h-14 text-sm font-black uppercase tracking-wider shadow-2xl flex items-center justify-center space-x-3 italic active:scale-95 transition-transform cursor-pointer"
                   >
                      <span>Checkout — {formatCurrency(finalTotal)}</span>
                      <ArrowRight className="w-5 h-5" />
                   </button>
                </div>
                
                <p className="mt-5 text-xs text-center uppercase tracking-[0.2em] text-zinc-400 leading-relaxed italic font-medium">
                   All items are custom printed. Changes cannot be made after the order is placed.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
