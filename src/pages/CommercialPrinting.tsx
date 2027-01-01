import { useRef, useState, type FormEvent } from 'react';
import {
  Award, BookOpen, Check, CreditCard, FileText, Gift, Image, Layout, Lightbulb, Loader2, Mail, MessageCircle, Shirt,
} from 'lucide-react';
import SEO from '../components/SEO';
import { cn } from '../lib/utils';
import { shopWhatsApp, WHATSAPP_DISPLAY } from '../lib/site';
import { isMobileNumber, sendBulkInquiry } from '../services/orders';

const PRODUCTS = [
  { name: 'Visiting cards', icon: CreditCard },
  { name: 'Letterheads', icon: FileText },
  { name: 'Envelopes', icon: Mail },
  { name: 'Brochures', icon: BookOpen },
  { name: 'Pamphlets & flyers', icon: Layout },
  { name: 'Certificates', icon: Award },
  { name: 'T-shirts', icon: Shirt },
  { name: 'Posters', icon: Image },
  { name: 'Photo gifts', icon: Gift },
  { name: 'Something else', icon: Lightbulb },
];

// Pressing an idea fills in the form, and the customer can change everything
const IDEAS = [
  { title: 'Start a business', products: ['Visiting cards', 'Letterheads', 'Envelopes'], text: 'I am starting a business and want matching visiting cards, letterheads and envelopes with my logo.' },
  { title: 'College fest or event', products: ['Certificates', 'Posters', 'T-shirts'], text: 'We are planning an event and need certificates, posters and T-shirts in the same theme.' },
  { title: 'Team T-shirts', products: ['T-shirts'], text: 'We want T-shirts with the same design for our whole team. The sizes we need are: ' },
  { title: 'Wedding or birthday gifts', products: ['Photo gifts', 'Envelopes'], text: 'We want small photo gifts for our guests. The function is on: ' },
  { title: 'Promote a shop', products: ['Pamphlets & flyers', 'Brochures', 'Posters'], text: 'I want to promote my shop with pamphlets, brochures and posters.' },
];

const QUANTITIES = ['25', '50', '100', '250', '500', '1000+'];

const inputClass = 'w-full bg-zinc-950 border border-zinc-700 rounded-md px-4 h-13 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-brand-yellow';

export default function CommercialPrinting() {
  const formRef = useRef<HTMLFormElement>(null);
  const busy = useRef(false); // Locks at once, so a double tap cannot send twice
  const [selected, setSelected] = useState<string[]>([]);
  const [form, setForm] = useState({ name: '', phone: '', quantity: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [error, setError] = useState<'product' | 'phone' | null>(null);

  const set = (values: Partial<typeof form>) => setForm({ ...form, ...values });

  const toggle = (name: string) => {
    setError(null);
    setSelected(selected.includes(name) ? selected.filter((p) => p !== name) : [...selected, name]);
  };

  const pickIdea = (idea: (typeof IDEAS)[number]) => {
    setError(null);
    setSelected(idea.products);
    // Never replace what the customer typed
    if (!form.message.trim() || IDEAS.some((i) => i.text === form.message)) set({ message: idea.text });
    formRef.current?.scrollIntoView({ block: 'start' });
  };

  const summary = `Hi ARTiE PRINTz, I have a bulk order idea.\n\nName: ${form.name}\nProducts: ${selected.join(', ')}\nQuantity: ${form.quantity}\nIdea: ${form.message || '-'}\n\nMy logo, design or photos:`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    if (selected.length === 0) {
      setError('product');
      formRef.current?.scrollIntoView({ block: 'start' });
      return;
    }
    if (!isMobileNumber(form.phone)) return setError('phone');
    setError(null);
    busy.current = true;
    setStatus('sending');
    try {
      await sendBulkInquiry({ ...form, productType: selected.join(', ') });
      setStatus('sent');
    } catch (err) {
      console.error('Bulk inquiry not sent:', err);
      setStatus('failed');
    }
    busy.current = false;
  };

  const whatsAppButton = (label: string) => (
    <a href={shopWhatsApp(summary)} target="_blank" rel="noreferrer" className="mt-4 h-14 rounded-md bg-[#25D366] text-black font-black flex items-center justify-center gap-2 hover:brightness-110">
      <MessageCircle className="w-5 h-5" /> {label}
    </a>
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-8 md:pt-12 pb-16">
      <SEO
        title="Bulk & Commercial Printing in Chennai | ARTiE PRINTz"
        description="Bulk printing in Chennai: visiting cards, letterheads, certificates, pamphlets, brochures, T-shirts and photo gifts. Send your idea and get a quote on WhatsApp."
      />
      <header className="max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase leading-none">
          Bulk &amp; <span className="text-brand-yellow">commercial</span>
        </h1>
        <p className="mt-4 text-zinc-300 text-base md:text-lg">Tell us your idea and how many you need. We send you a price on WhatsApp.</p>
      </header>

      <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_30rem] gap-10 lg:gap-x-14 items-start lg:grid-rows-[auto_1fr]">
        <div className="min-w-0">
          <h2 className="text-2xl font-black italic tracking-tighter uppercase">Need an idea?</h2>
          <p className="mt-1 text-zinc-400">Press one and we fill in the form for you.</p>
          <ul className="mt-4 border-t border-zinc-800">
            {IDEAS.map((idea) => (
              <li key={idea.title} className="border-b border-zinc-800">
                <button onClick={() => pickIdea(idea)} className="group w-full min-h-16 py-3 text-left flex items-center gap-4">
                  <span className="flex-1 min-w-0">
                    <span className="block font-black text-lg leading-tight group-hover:text-brand-yellow transition-colors">{idea.title}</span>
                    <span className="block text-sm text-zinc-400 mt-0.5">{idea.products.join(', ')}</span>
                  </span>
                  <span className="shrink-0 text-sm font-bold underline underline-offset-4">Use this</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {status === 'sent' ? (
          <section role="status" className="rounded-lg bg-zinc-900 p-5 md:p-7 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <h2 className="text-2xl font-black italic tracking-tighter uppercase">We got your idea</h2>
            <p className="mt-2 text-zinc-300">We will message you on WhatsApp at {form.phone} with a price.</p>
            <p className="mt-3 text-zinc-300">Do you have a logo, design or photos? Send them in the chat now and the quote will be quicker.</p>
            {whatsAppButton('Send my design')}
            <button
              onClick={() => { setStatus('idle'); setSelected([]); set({ quantity: '', message: '' }); }}
              className="mt-4 min-h-11 text-sm font-bold underline underline-offset-4"
            >
              Send another idea
            </button>
          </section>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="rounded-lg bg-zinc-900 p-4 md:p-7 space-y-5 scroll-mt-20 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <fieldset>
              <legend className="font-black text-lg">What do you need?</legend>
              <p role={error === 'product' ? 'alert' : undefined} className={cn('text-sm mt-0.5 mb-3', error === 'product' ? 'text-brand-accent font-bold' : 'text-zinc-400')}>
                {error === 'product' ? 'Please choose at least one product.' : 'Choose one or more.'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PRODUCTS.map(({ name, icon: Icon }) => {
                  const on = selected.includes(name);
                  return (
                    <button key={name} type="button" aria-pressed={on} onClick={() => toggle(name)} className={cn('min-h-12 px-3 py-2 rounded-md border text-left text-sm font-bold leading-tight flex items-center gap-2 transition-colors', on ? 'bg-brand-yellow border-brand-yellow text-black' : 'border-zinc-700 hover:border-zinc-400')}>
                      {on ? <Check className="w-4 h-4 shrink-0" /> : <Icon className="w-4 h-4 shrink-0 text-zinc-400" />}{name}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="bulk-quantity" className="block font-bold text-sm mb-1.5">How many?</label>
              <div className="grid grid-cols-6 gap-1.5 mb-2">
                {QUANTITIES.map((q) => (
                  <button key={q} type="button" aria-pressed={form.quantity === q} onClick={() => set({ quantity: q })} className={cn('h-11 rounded-md border text-sm font-bold', form.quantity === q ? 'bg-brand-yellow border-brand-yellow text-black' : 'border-zinc-700 hover:border-zinc-400')}>{q}</button>
                ))}
              </div>
              <input id="bulk-quantity" required maxLength={100} placeholder="Or type it, like 200 cards, 30 T-shirts" value={form.quantity} onChange={(e) => set({ quantity: e.target.value })} className={inputClass} />
            </div>

            <label className="block">
              <span className="block font-bold text-sm mb-1.5">Your idea</span>
              <textarea rows={4} maxLength={4000} placeholder="What is it for? Which text, colours or date?" value={form.message} onChange={(e) => set({ message: e.target.value })} className={cn(inputClass, 'h-auto py-3 resize-y')} />
            </label>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block font-bold text-sm mb-1.5">Your name</span>
                <input required autoComplete="name" maxLength={200} value={form.name} onChange={(e) => set({ name: e.target.value })} className={inputClass} />
              </label>
              <label className="block">
                <span className="block font-bold text-sm mb-1.5">WhatsApp number</span>
                <input required type="tel" autoComplete="tel" maxLength={20} placeholder="10-digit number" aria-invalid={error === 'phone'} value={form.phone} onChange={(e) => set({ phone: e.target.value })} className={cn(inputClass, error === 'phone' && 'border-brand-accent')} />
                {error === 'phone' && <span role="alert" className="block text-sm mt-1.5 text-brand-accent font-bold">Enter your 10-digit mobile number.</span>}
              </label>
            </div>

            <button type="submit" disabled={status === 'sending'} className="w-full h-14 rounded-md bg-brand-yellow text-black font-black flex items-center justify-center gap-2 hover:bg-white transition-colors disabled:opacity-60">
              {status === 'sending' ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending</> : 'Get my price'}
            </button>
            {status === 'failed' && (
              <div role="alert">
                <p className="font-bold">We could not send your idea. Nothing you typed is lost.</p>
                {whatsAppButton('Send it on WhatsApp')}
              </div>
            )}
          </form>
        )}

        <div className="min-w-0">
          <h2 className="text-2xl font-black italic tracking-tighter uppercase">Why order in bulk with us</h2>
          <ul className="mt-4 space-y-2 text-zinc-300">
            {['Lower price per piece for bulk quantities', 'Free design review before we print', 'Express delivery options within Tamil Nadu'].map((text) => (
              <li key={text} className="flex gap-3"><Check className="w-5 h-5 shrink-0 text-brand-yellow mt-0.5" />{text}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-zinc-400">
            Mon to Sat, 10 AM to 7 PM · <a className="text-white font-bold whitespace-nowrap" href="tel:+919962200444">{WHATSAPP_DISPLAY}</a> · <a className="text-white font-bold" href="mailto:artieprintz@gmail.com">artieprintz@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
