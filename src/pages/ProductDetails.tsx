import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DELIVERY_FEE, PRODUCTS, CATEGORIES } from '../lib/constants';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { formatCurrency, cn, priceFor } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Info, ShoppingBag, ArrowLeft, CheckCircle2, Heart, Plus, Minus } from 'lucide-react';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import NotFound from './NotFound';
import { absoluteUrl, breadcrumbSchema, SITE_NAME } from '../lib/site';

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = product ? isInWishlist(product.id) : false;

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || '');
  const [selectedOption, setSelectedOption] = useState(product?.options?.[0] || '');
  const [customSize, setCustomSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    // Automatically switch the image when a size (color) is selected, 
    // assuming the order of sizes matches the order of images.
    if (product?.sizes && product.images && product.images.length >= product.sizes.length) {
      const idx = product.sizes.indexOf(selectedSize);
      if (idx !== -1 && idx < product.images.length) {
        setActiveImageIndex(idx);
      }
    }
  }, [selectedSize, product]);

  const [addedPopup, setAddedPopup] = useState(false);
  const [wishlistPopup, setWishlistPopup] = useState(false);

  if (!product) {
    return <NotFound />;
  }

  const currentPrice = priceFor(product, { option: selectedOption, variant: selectedVariant, size: selectedSize });

  const handleAddToCart = () => {
    addItem({
      productId: product!.id,
      name: product!.name,
      price: currentPrice,
      image: product!.image,
      size: selectedSize,
      variant: selectedVariant,
      option: selectedOption,
      customSize: customSize,
    }, quantity);
    
    setAddedPopup(true);
    setTimeout(() => setAddedPopup(false), 2000);
  };

  const handleToggleWishlist = () => {
    toggleItem({
      id: product!.id,
      name: product!.name,
      price: product!.price,
      image: product!.image,
    });
    if (!inWishlist) {
      setWishlistPopup(true);
      setTimeout(() => setWishlistPopup(false), 2000);
    }
  };

  const category = CATEGORIES.find((c) => c.id === product.category)!;
  const seoName = product.seoName || product.name;
  const prices = product.priceMap ? Object.values(product.priceMap) : [product.price];
  const priceLabel = `${prices.length > 1 ? 'from ' : ''}₹${Math.min(...prices)}`;
  const choices = product.options || product.sizes;
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 5);
  const suggestions = related.length
    ? related
    : PRODUCTS.filter((p, i) => p.id !== product.id && PRODUCTS.findIndex((q) => q.category === p.category) === i).slice(0, 5);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: seoName,
      image: [...new Set([product.image, ...(product.images || [])])].map(absoluteUrl),
      description: product.description,
      sku: product.id,
      category: category.label,
      brand: { '@type': 'Brand', name: SITE_NAME },
      offers: {
        '@type': 'Offer',
        url: absoluteUrl(`/${product.id}`),
        priceCurrency: 'INR',
        price: currentPrice,
        itemCondition: 'https://schema.org/NewCondition',
        availability: 'https://schema.org/InStock',
        seller: { '@type': 'Organization', name: SITE_NAME },
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'IN',
          returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
        },
      },
    },
    breadcrumbSchema([
      { name: 'Shop', path: '/shop' },
      { name: category.label, path: `/shop/${category.slug}` },
      { name: seoName, path: `/${product.id}` },
    ]),
  ];

  return (
    <div className="bg-[#080808] min-h-screen pt-4 md:pt-8 pb-16">
      <SEO
        title={`${seoName} ${priceLabel} | ${SITE_NAME}`}
        description={`${product.description} ${choices ? `Available in ${choices.join(', ')}. ` : ''}Price ${priceLabel}. Delivery across Tamil Nadu.`}
        image={product.ogImage}
        schema={schema}
      />
      <div className="max-w-[1400px] mx-auto px-4 md:px-10">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs uppercase tracking-wide font-medium text-zinc-300 mb-5 md:mb-8 whitespace-nowrap overflow-hidden">
          <Link to="/shop" className="hover:text-brand-accent flex items-center transition-colors">
             <ArrowLeft className="w-3 h-3 mr-2" /> Back to Shop
          </Link>
          <span className="mx-2 opacity-20">/</span>
          <Link to={`/shop/${category.slug}`} className="hover:text-brand-accent transition-colors">{category.label}</Link>
          <span className="mx-2 opacity-20">/</span>
          <span className="text-white italic">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-5">
             <div className="space-y-4 max-w-xl mx-auto lg:sticky lg:top-24">
                <motion.div 
                  key={activeImageIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="aspect-[4/5] bg-zinc-900 border border-zinc-800 shadow-2xl relative overflow-hidden group"
                >
                   <img 
                     src={product.images?.[activeImageIndex] || product.image} 
                     alt={`${seoName} by ARTiE PRINTz`}
                     fetchPriority="high"
                     className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-1000" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-tr from-[#080808]/40 to-transparent pointer-events-none" />
                </motion.div>

                {/* Thumbnails */}
                {product.images && product.images.length > 1 && (
                  <div className="grid grid-cols-5 gap-4">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={cn(
                          "aspect-square border-2 transition-all overflow-hidden bg-zinc-900",
                          activeImageIndex === idx ? "border-brand-accent scale-105" : "border-zinc-800 opacity-50 hover:opacity-100"
                        )}
                      >
                         <img src={img} loading="lazy" className="w-full h-full object-cover" alt={`${product.name} Gallery Image ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}

             </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-7">
            <div>
              <h1 className="text-3xl md:text-5xl xl:text-6xl font-black tracking-tighter italic leading-[0.95] mb-4 uppercase">{product.name}</h1>
              
              <div className="flex items-center justify-between mb-6 pb-5 border-b border-zinc-900">
                 <p className="text-3xl font-black">{formatCurrency(currentPrice)}</p>
                 <span className="text-xs font-bold uppercase tracking-wide text-brand-accent italic">Original Design</span>
              </div>

              <div className="space-y-6">
                {/* Variant Selector */}
                {product.variants && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold mb-3 text-zinc-300">Select Style</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((v) => (
                        <button
                          key={v}
                          onClick={() => setSelectedVariant(v)}
                          className={cn(
                            "min-w-12 min-h-11 px-4 rounded-md text-sm font-bold border transition-all",
                            selectedVariant === v ? "bg-brand-yellow text-black border-brand-yellow" : "border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white"
                          )}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selector */}
                {product.sizes && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold mb-3 text-zinc-300">Select Size</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={cn(
                            "min-w-12 min-h-11 px-4 rounded-md text-sm font-bold border transition-all",
                            selectedSize === s ? "bg-brand-yellow text-black border-brand-yellow" : "border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {selectedSize === 'Custom Size' && (
                      <input 
                        type="text"
                        placeholder="ENTER YOUR SIZE"
                        className="mt-6 w-full bg-zinc-900/50 border border-zinc-700 px-6 py-4 text-xs uppercase tracking-[0.2em] focus:outline-none focus:border-brand-accent transition-all font-medium text-white placeholder:text-zinc-400"
                        value={customSize}
                        onChange={(e) => setCustomSize(e.target.value)}
                      />
                    )}
                  </div>
                )}

                {/* Magazine Options */}
                {product.options && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold mb-3 text-zinc-300">Options</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.options.map((o) => (
                        <button
                          key={o}
                          onClick={() => setSelectedOption(o)}
                          className={cn(
                            "min-w-12 min-h-11 px-4 rounded-md text-sm font-bold border transition-all",
                            selectedOption === o ? "bg-brand-yellow text-black border-brand-yellow" : "border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white"
                          )}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="pt-5 border-t border-zinc-900">
                  <h4 className="text-xs uppercase tracking-wider font-bold mb-3 text-zinc-300">Quantity</h4>
                  <div className="flex items-center space-x-6 bg-zinc-950 border border-zinc-700 w-fit p-2">
                     <button 
                       onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                       className="w-11 h-11 flex items-center justify-center hover:bg-zinc-900 transition-colors text-zinc-400 hover:text-white"
                     >
                       <Minus className="w-4 h-4" />
                     </button>
                     <span className="text-sm font-mono font-bold w-4 text-center">{quantity}</span>
                     <button 
                       onClick={() => setQuantity(prev => prev + 1)}
                       className="w-11 h-11 flex items-center justify-center hover:bg-zinc-900 transition-colors text-zinc-400 hover:text-white"
                     >
                       <Plus className="w-4 h-4" />
                     </button>
                  </div>
                </div>

                 <div className="pt-4 space-y-5">
                   {/* Actions Group */}
                   <div className="flex flex-col space-y-4">
                     <div className="hidden lg:flex gap-3 max-w-lg">
                       <button 
                         onClick={handleAddToCart}
                         className="flex-1 bg-brand-yellow text-black rounded-md h-14 text-sm font-black uppercase tracking-wide hover:bg-white transition-colors shadow-2xl flex items-center justify-center space-x-4 italic"
                       >
                         <ShoppingBag className="w-5 h-5" />
                         <span>Add to Cart — {formatCurrency(currentPrice)}</span>
                       </button>
                       <button 
                         onClick={handleToggleWishlist}
                         className={cn(
                          "w-14 rounded-md border border-zinc-700 transition-all transform hover:-translate-y-1 shadow-2xl flex items-center justify-center italic",
                          inWishlist ? "bg-brand-accent border-brand-accent text-white" : "bg-black text-white hover:border-zinc-700"
                         )}
                         title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                       >
                         <Heart className={cn("w-5 h-5", inWishlist && "fill-current")} />
                       </button>
                     </div>
                   </div>
                   
                   {/* Mobile Sticky Button */}
                   <div className="lg:hidden fixed bottom-0 left-0 right-0 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[#080808] border-t border-zinc-800 z-40 flex gap-2">
                      <button 
                        onClick={handleAddToCart}
                        className="flex-1 rounded-md bg-brand-yellow text-black h-14 text-sm font-black uppercase tracking-wider shadow-2xl flex items-center justify-center space-x-4 italic active:scale-95 transition-transform"
                      >
                        <ShoppingBag className="w-5 h-5" />
                        <span>Add to Cart — {formatCurrency(currentPrice)}</span>
                      </button>
                      <button 
                        onClick={handleToggleWishlist}
                        className={cn(
                          "w-14 shrink-0 rounded-md border border-zinc-700 shadow-2xl flex items-center justify-center italic active:scale-95 transition-transform",
                          inWishlist ? "bg-brand-accent border-brand-accent text-white" : "bg-black/60 text-white"
                        )}
                      >
                        <Heart className={cn("w-5 h-5", inWishlist && "fill-current")} />
                      </button>
                   </div>
                   
                   <p className="text-xs text-zinc-300 tracking-[0.05em] flex items-start leading-relaxed uppercase font-medium">
                     <Info className="w-3 h-3 mr-3 mt-1 flex-shrink-0 text-brand-accent" />
                     Ready in 48 hours. Delivery across Tamil Nadu ₹{DELIVERY_FEE} per order, pick up free. Custom items cannot be returned.
                   </p>
                </div>

                <div className="pt-4">
                   <details className="cursor-pointer group">
                      <summary className="list-none flex justify-between items-center py-6 border-t border-zinc-900 group-hover:text-brand-accent transition-colors">
                         <span className="text-xs font-black uppercase tracking-wide">Product Description</span>
                         <ChevronRight className="w-4 h-4 text-zinc-400 group-open:rotate-90 transition-transform" />
                      </summary>
                      <div className="py-8 text-zinc-300 font-light text-sm leading-relaxed whitespace-pre-line border-t border-zinc-900/50">
                         {product.description}
                         {"\n\n"}
                         <span className="text-white font-bold opacity-60">DETAILS:</span>{"\n"}
                         {product.category === 'TSHIRT' && '• Material: Heavyweight cotton.\n'}
                         {product.category === 'POSTER' && '• Material: High-quality paper.\n• Finish: Matte finish.\n'}
                         {choices && `• Available in: ${choices.join(', ')}.\n`}
                         • Quality: High-quality colors.
                      </div>
                   </details>
                   <details className="cursor-pointer group">
                      <summary className="list-none flex justify-between items-center py-6 border-t border-zinc-900 group-hover:text-brand-accent transition-colors">
                         <span className="text-xs font-black uppercase tracking-wide">Shipping & Returns</span>
                         <ChevronRight className="w-4 h-4 text-zinc-400 group-open:rotate-90 transition-transform" />
                      </summary>
                      <div className="py-8 text-zinc-300 font-light text-sm space-y-6 leading-relaxed border-t border-zinc-900/50">
                         <p>Delivery across Tamil Nadu costs ₹{DELIVERY_FEE} per order. Pick up is free. Delivery takes 3-5 business days after dispatch.</p>
                         <p>All custom orders are final. Please check details before ordering.</p>
                      </div>
                   </details>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-10 pt-16">
        <h2 className="text-2xl md:text-4xl font-black tracking-tighter italic uppercase mb-6">You may also <span className="text-brand-yellow">like</span></h2>
        <div className="product-grid">
          {suggestions.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Notifications */}
      <AnimatePresence>
        {addedPopup && (
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed bottom-24 inset-x-3 sm:left-auto sm:right-8 bg-white text-black rounded-lg px-5 py-3 z-[100] flex items-center space-x-4 shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-zinc-100"
          >
             <div className="bg-brand-accent p-2">
                <CheckCircle2 className="w-5 h-5 text-white" />
             </div>
             <div className="text-lg font-black">Added to cart</div>
          </motion.div>
        )}
        {wishlistPopup && (
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed bottom-24 inset-x-3 sm:left-auto sm:right-8 bg-white text-black rounded-lg px-5 py-3 z-[100] flex items-center space-x-4 shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-zinc-100"
          >
             <div className="bg-brand-accent p-2">
                <Heart className="w-5 h-5 text-white fill-current" />
             </div>
             <div className="text-lg font-black">Saved to Wishlist</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
