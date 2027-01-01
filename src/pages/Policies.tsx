import { DELIVERY_FEE } from '../lib/constants';
import SEO from '../components/SEO';
import { ShieldCheck, FileText } from 'lucide-react';

export default function Policies() {
  return (
    <div className="min-h-screen pt-8 md:pt-14 pb-20 px-4 md:px-10 max-w-4xl mx-auto bg-[#080808] text-white">
      <SEO
        title="Privacy Policy & Terms of Service | ARTiE PRINTz"
        description="ARTiE PRINTz privacy policy and terms of service. How we handle your photos, data and order information for custom prints, tees and personalized gifts."
      />
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase mb-12">PRIVACY <span className="text-brand-yellow">&amp; TERMS</span></h1>
      <p className="text-zinc-400 text-lg font-light leading-relaxed italic mb-16">
        By placing an order with ARTiE PRINTz you agree to the following policies. We keep them short and human.
      </p>

      <div className="space-y-10">
        <section className="border border-zinc-800 bg-zinc-900/30 p-10">
          <div className="flex items-center space-x-4 mb-6">
            <ShieldCheck className="w-6 h-6 text-brand-accent" />
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">Privacy</h2>
          </div>
          <ul className="space-y-3 text-zinc-400 leading-relaxed list-disc pl-5">
            <li>Photos you upload are used <span className="text-white font-bold">only</span> to fulfil your order and are deleted from our active systems 30 days after delivery.</li>
            <li>We never sell or share your personal data with third parties outside of delivery and payment processing.</li>
            <li>Order notifications are sent to a private Discord channel accessible only to the ARTiE PRINTz team.</li>
            <li>To request deletion of your data, message us on WhatsApp with the email or phone number used at checkout.</li>
          </ul>
        </section>

        <section className="border border-zinc-800 bg-zinc-900/30 p-10">
          <div className="flex items-center space-x-4 mb-6">
            <FileText className="w-6 h-6 text-brand-accent" />
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">Terms of Service</h2>
          </div>
          <ul className="space-y-3 text-zinc-400 leading-relaxed list-disc pl-5">
            <li>All products are <span className="text-white font-bold">custom printed on demand</span> — once production begins the order cannot be cancelled or refunded.</li>
            <li>Prices on the site include design coordination. Delivery within Tamil Nadu costs ₹{DELIVERY_FEE} per order. Pick up is free.</li>
            <li>Bulk and commercial orders are subject to a separate written quote.</li>
            <li>ARTiE PRINTz reserves the right to decline orders that violate copyright or contain offensive content.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
