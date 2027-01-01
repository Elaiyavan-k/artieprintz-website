import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';
import HowToOrder from './pages/HowToOrder';
import FAQ from './pages/FAQ';
import WishlistPage from './pages/WishlistPage';
import CommercialPrinting from './pages/CommercialPrinting';
import About from './pages/About';
import Shipping from './pages/Shipping';
import Policies from './pages/Policies';
import NotFound from './pages/NotFound';
import PromoModal from './components/PromoModal';
import SEO from './components/SEO';
import { lazy, Suspense, useEffect } from 'react';
import { useCartStore } from './store/useCartStore';
import { PRODUCTS } from './lib/constants';
import { formatCurrency } from './lib/utils';
import { ShoppingBag } from 'lucide-react';

// Not needed by search engines or first-time visitors, so loaded on demand.
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'));

// Private pages: reachable, but kept out of search results.
const PRIVATE_PAGES: Record<string, string> = {
  '/cart': 'Your Cart',
  '/wishlist': 'Your Wishlist',
  '/checkout': 'Checkout',
  '/success': 'Order Placed',
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const { items, total } = useCartStore();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const showFloatingCart = count > 0 && !/^\/(cart|checkout|success|commercial)\/?$/.test(location.pathname);
  // Product pages have their own order bar on phones
  const isProductPage = PRODUCTS.some((p) => p.id === location.pathname.replace(/\//g, ''));

  const privateTitle = PRIVATE_PAGES[location.pathname.replace(/(.)\/+$/, '$1')];

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">
      <div className="grain-overlay" />
      <Navbar />
      <ScrollToTop />
      {privateTitle && <SEO title={`${privateTitle} | ARTiE PRINTz`} description="ARTiE PRINTz custom prints." noindex />}
      <PromoModal />
      
      {/* initial={false}: show the first page immediately instead of fading it in (faster LCP) */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="pt-16"
        >
          <Suspense fallback={<div className="min-h-screen" />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:category" element={<Shop />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<OrderSuccess />} />
            <Route path="/how-to-order" element={<HowToOrder />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/about" element={<About />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/commercial" element={<CommercialPrinting />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/policies" element={<Policies />} />
            {/* SEO Friendly Product Route at the bottom so it doesn't overlap */}
            <Route path="/:id" element={<ProductDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>

      {/* Cart bar: full width on phones, corner button on computers */}
      <AnimatePresence>
        {showFloatingCart && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.25 }}
            className={`fixed z-40 inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] lg:left-auto lg:right-8 lg:bottom-8 ${isProductPage ? 'hidden lg:block' : ''}`}
          >
            <Link
              to="/cart"
              className="h-14 px-5 rounded-lg bg-white text-black font-black flex items-center justify-between gap-6 shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:bg-brand-yellow transition-colors"
            >
              <span className="text-sm">{count} {count === 1 ? 'item' : 'items'} · {formatCurrency(total())}</span>
              <span className="text-sm flex items-center gap-2">View cart <ShoppingBag className="w-5 h-5" /></span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
