import { ChevronRight } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import SEO from '../components/SEO';

export default function FAQ() {
  const faqs = [
    { q: "HOW LONG DOES PRINTING TAKE?", a: "Every order is custom printed. We usually take 24-48 hours to curate and print your items before they are shipped." },
    { q: "CAN I CANCEL MY ORDER?", a: "Once an order enters the 'Printing' stage, it cannot be cancelled as it is custom-made for you." },
    { q: "WHAT IF MY PRINT IS DAMAGED?", a: "We take extreme care in packaging, but if anything arrives damaged, contact us on WhatsApp with photos within 24 hours of delivery." },
    { q: "DO YOU DO CUSTOM BULK ORDERS?", a: "Yes, we handle bulk orders for events, brands, and shoots. Send us your idea on the Bulk Orders page and we reply with a price on WhatsApp." }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <div className="min-h-screen pt-8 md:pt-14 pb-20 px-4 md:px-10 max-w-4xl mx-auto bg-[#080808]">
       <SEO
         title="FAQ — Printing Process & Ordering Guide | ARTiE PRINTz"
         description="Frequently asked questions about ARTiE PRINTz custom printing processes, bulk order pricing, print damage replacement policies, and dispatch times."
         schema={faqSchema}
       />
       <h1 className="text-4xl md:text-6xl font-black tracking-tighter italic mb-20 uppercase text-white">THE <span className="text-brand-yellow">FAQ</span></h1>
       
       <h2 className="sr-only">Frequently Asked Questions</h2>
       <div className="space-y-6">
          {faqs.map((faq, i) => (
            <details key={i} className="group cursor-pointer border border-zinc-800 bg-zinc-900/30 overflow-hidden">
               <summary className="list-none flex justify-between items-center p-10 group-hover:bg-zinc-900 transition-all">
                  <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-white group-hover:text-brand-accent transition-colors">{faq.q}</h3>
                  <div className="w-10 h-10 border border-zinc-800 flex items-center justify-center group-open:rotate-90 transition-transform">
                    <ChevronRight className="w-5 h-5 text-zinc-400" />
                  </div>
               </summary>
               <div className="px-5 md:px-8 pb-6 pt-4 text-zinc-400 text-lg font-bold italic leading-relaxed border-t border-zinc-800/50">
                  {faq.a}
               </div>
            </details>
          ))}
       </div>

       <div className="mt-16 p-6 md:p-12 border border-zinc-800 bg-zinc-900 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-accent/5 blur-3xl rounded-full"></div>
          <h4 className="text-sm uppercase tracking-wider font-black text-zinc-400 mb-8 italic">Still have questions?</h4>
          <div className="flex items-center justify-center">
            <WhatsAppButton phone="919962200444" message="Hi%20I%20have%20a%20question" />
          </div>
       </div>
    </div>
  );
}
