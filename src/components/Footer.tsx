import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../lib/constants';

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-zinc-900 pt-12 pb-28 lg:pb-12 px-4 md:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-accent/5 blur-[150px] rounded-full -z-10 translate-y-1/2"></div>
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
        <div className="col-span-2">
          <Link to="/" className="text-3xl font-black tracking-tighter mb-5 block text-white italic transition-all hover:text-brand-accent">
            ARTiE <span className="text-brand-accent">PRINTz</span>
          </Link>
          <p className="text-zinc-300 text-sm max-w-sm mb-6 font-bold leading-relaxed italic">
            High-quality prints and custom streetwear. Custom printed in Chennai, shipped across Tamil Nadu.
          </p>
          <div className="space-y-3 mb-6">
            <div className="flex items-center space-x-4 text-zinc-300 hover:text-white transition-colors group">
              <span className="text-xs uppercase tracking-wider font-black italic text-zinc-400 group-hover:text-brand-accent transition-colors">MAIL —</span>
              <a href="mailto:artieprintz@gmail.com" className="text-sm font-black italic lowercase tracking-wider text-white">artieprintz@gmail.com</a>
            </div>
            <div className="flex items-center space-x-4 text-zinc-300 hover:text-white transition-colors group">
              <span className="text-xs uppercase tracking-wider font-black italic text-zinc-400 group-hover:text-brand-accent transition-colors">WHATSAPP —</span>
              <a href="https://wa.me/919962200444" target="_blank" rel="noreferrer" className="text-sm font-black italic tracking-wider text-white">+91 99622 00444</a>
            </div>
          </div>
          <div className="flex space-x-6">
            <a href="https://instagram.com/artieprintz.shop" aria-label="Instagram" target="_blank" rel="noreferrer" className="w-12 h-12 border border-zinc-700 rounded-none flex items-center justify-center hover:bg-white hover:text-black hover:border-white transition-all shadow-xl">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://wa.me/919962200444" aria-label="WhatsApp" target="_blank" rel="noreferrer" className="w-12 h-12 border border-zinc-700 rounded-none flex items-center justify-center hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all shadow-xl">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider mb-5 font-black text-zinc-300 italic border-b border-zinc-700 pb-4 inline-block">MENU</h4>
          <ul className="space-y-3 text-sm font-black italic">
            <li><Link to="/shop" className="text-zinc-400 hover:text-brand-accent transition-colors">SHOP</Link></li>
            <li><Link to="/commercial" className="text-zinc-400 hover:text-brand-accent transition-colors">BULK & COMMERCIAL</Link></li>
            <li><Link to="/how-to-order" className="text-zinc-400 hover:text-brand-accent transition-colors">HOW TO ORDER</Link></li>
            <li><Link to="/faq" className="text-zinc-400 hover:text-brand-accent transition-colors">FAQ</Link></li>
            <li><Link to="/about" className="text-zinc-400 hover:text-brand-accent transition-colors">ABOUT</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider mb-5 font-black text-zinc-300 italic border-b border-zinc-700 pb-4 inline-block">PRODUCTS</h4>
          <ul className="space-y-3 text-sm font-black italic">
            {CATEGORIES.filter((cat) => PRODUCTS.some((p) => p.category === cat.id)).map((cat) => (
              <li key={cat.id}><Link to={`/shop/${cat.slug}`} className="text-zinc-400 hover:text-brand-accent transition-colors uppercase">{cat.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1400px] mx-auto pt-8 mt-10 gap-4 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-sm tracking-wider font-black uppercase text-zinc-400 italic text-center space-y-3 md:space-y-0">
        <p>© {new Date().getFullYear()} ARTiE_PRINTz / ALL RIGHTS RESERVED</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-zinc-400">
          <Link to="/policies" className="hover:text-white transition-colors">PRIVACY POLICY</Link>
          <Link to="/policies" className="hover:text-white transition-colors">TERMS OF SERVICE</Link>
          <Link to="/shipping" className="hover:text-white transition-colors">SHIPPING POLICY</Link>
        </div>
      </div>
    </footer>
  );
}
