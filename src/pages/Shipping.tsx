import { DELIVERY_FEE } from '../lib/constants';
import SEO from '../components/SEO';
import { Truck, Package, Clock } from 'lucide-react';

export default function Shipping() {
  return (
    <div className="min-h-screen pt-8 md:pt-14 pb-20 px-4 md:px-10 max-w-4xl mx-auto bg-[#080808] text-white">
      <SEO
        title="Shipping Policy | ARTiE PRINTz"
        description="ARTiE PRINTz shipping policy: delivery timelines, packing process, damage replacement and the regions we currently ship to (Tamil Nadu, India)."
      />
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase mb-12">SHIPPING <span className="text-brand-yellow">POLICY</span></h1>
      <p className="text-zinc-400 text-lg font-light leading-relaxed italic mb-16">
        We currently ship across Tamil Nadu, India. All orders are custom printed and dispatched with care.
      </p>

      <div className="space-y-10">
        <section className="border border-zinc-800 bg-zinc-900/30 p-10">
          <div className="flex items-center space-x-4 mb-6">
            <Clock className="w-6 h-6 text-brand-accent" />
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">Production Time</h2>
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Every order is custom printed. Standard production takes <span className="text-white font-bold">2-3 business days</span> from the moment we receive your photos and design confirmation on WhatsApp. Bulk and commercial orders may take longer — we'll confirm a timeline before payment.
          </p>
        </section>

        <section className="border border-zinc-800 bg-zinc-900/30 p-10">
          <div className="flex items-center space-x-4 mb-6">
            <Truck className="w-6 h-6 text-brand-accent" />
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">Delivery</h2>
          </div>
          <ul className="space-y-3 text-zinc-400 leading-relaxed list-disc pl-5">
            <li>Delivery across Tamil Nadu costs <span className="text-white font-bold">₹{DELIVERY_FEE}</span> per order.</li>
            <li>Pick up is free. We contact you on WhatsApp to arrange it.</li>
            <li>Standard delivery within Tamil Nadu: <span className="text-white font-bold">3-5 business days</span> after dispatch.</li>
            <li>Tracking details are shared on WhatsApp once your order is dispatched.</li>
            <li>Cash on Delivery is not available — orders are confirmed via WhatsApp before production begins.</li>
          </ul>
        </section>

        <section className="border border-zinc-800 bg-zinc-900/30 p-10">
          <div className="flex items-center space-x-4 mb-6">
            <Package className="w-6 h-6 text-brand-accent" />
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">Damaged or Lost Orders</h2>
          </div>
          <p className="text-zinc-400 leading-relaxed">
            We package every order with protective sleeves and rigid mailers. If your order arrives damaged, please send us a photo on WhatsApp within <span className="text-white font-bold">24 hours</span> of delivery and we'll reprint and resend it at no extra cost.
          </p>
        </section>
      </div>
    </div>
  );
}
