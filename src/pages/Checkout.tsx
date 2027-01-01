import { DELIVERY_FEE } from '../lib/constants';
import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, MessageCircle, Store, Truck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { usePromoStore } from '../store/usePromoStore';
import { cn, formatCurrency } from '../lib/utils';
import { shopWhatsApp } from '../lib/site';
import { isMobileNumber, placeOrder, type ShippingMethod } from '../services/orders';

const inputClass = 'w-full bg-zinc-900 border border-zinc-700 rounded-md px-4 h-13 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-brand-yellow';

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-bold mb-1.5">{label}</span>
      {children}
    </label>
  );
}

export default function Checkout() {
  const { items, total, clearCart } = useCartStore();
  const { code, discount, clearPromo } = usePromoStore();
  const navigate = useNavigate();
  const [shipping, setShipping] = useState<ShippingMethod>('DELIVERY');
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', pin: '' });
  const busy = useRef(false); // Locks at once, so a double tap cannot send twice
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<'phone' | 'pin' | 'failed' | null>(null);

  const pickup = shipping === 'PICKUP';
  const subtotal = total();
  const shippingFee = pickup ? 0 : DELIVERY_FEE;
  const totalAmount = Math.max(0, subtotal + shippingFee - discount);

  const field = (name: keyof typeof form) => ({
    name,
    value: form[name],
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [name]: e.target.value }),
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy.current || items.length === 0) return;
    if (!isMobileNumber(form.phone)) return setError('phone');
    if (!pickup && !/^\d{6}$/.test(form.pin.replace(/\s/g, ''))) return setError('pin');

    busy.current = true;
    setError(null);
    setIsSubmitting(true);
    try {
      // Throws if the shop did not receive the order
      const { id } = await placeOrder(
        {
          customer_name: form.name,
          phone: form.phone,
          shipping,
          address: pickup ? undefined : `${form.address}, ${form.city}, Tamil Nadu - ${form.pin}`,
          promo: discount > 0 ? `${code} (-₹${discount})` : undefined,
          total: totalAmount,
        },
        items.map((item) => ({
          product_id: item.productId,
          product_name: item.name,
          quantity: item.quantity,
          price: item.price,
          size: item.size,
          variant: item.variant,
          option: item.option,
          custom_size: item.customSize,
        }))
      );
      navigate('/success', {
        replace: true,
        state: { orderId: id, items, total: totalAmount, customerName: form.name, phone: form.phone, shipping },
      });
      clearCart();
      clearPromo();
    } catch (err) {
      console.error('Error placing order:', err);
      setError('failed');
      setIsSubmitting(false);
      busy.current = false;
    }
  };

  if (items.length === 0 && !isSubmitting) {
    return (
      <div className="min-h-[70vh] px-4 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-black tracking-tighter italic uppercase">Your cart is empty</h1>
        <p className="mt-3 text-zinc-300">Add a product first, then come back to order.</p>
        <Link to="/shop" className="mt-6 h-12 px-6 rounded-md bg-brand-yellow text-black font-black text-sm flex items-center">Open the shop</Link>
      </div>
    );
  }

  const methods = [
    { id: 'DELIVERY', icon: Truck, title: 'Delivery', price: formatCurrency(DELIVERY_FEE), text: 'Tamil Nadu' },
    { id: 'PICKUP', icon: Store, title: 'Pick up', price: 'Free', text: 'no address' },
  ] as const;

  return (
    <div className="px-4 md:px-8 pt-6 md:pt-10 pb-32 lg:pb-20 max-w-5xl mx-auto">
      <Link to="/cart" className="inline-flex items-center gap-2 min-h-11 text-sm font-bold text-zinc-300 hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Back to cart
      </Link>
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic uppercase mt-1">Place your order</h1>
      <p className="mt-2 text-zinc-300">Your order is placed only when you press Place order.</p>

      <div className="mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-8 lg:gap-12 items-start">
        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-5 min-w-0">
          <fieldset>
            <legend className="text-sm font-bold mb-1.5">How do you want to get it?</legend>
            <div className="grid grid-cols-2 gap-3">
              {methods.map(({ id, icon: Icon, title, price, text }) => (
                <label
                  key={id}
                  className={cn(
                    'cursor-pointer rounded-md border-2 p-3 md:p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-white',
                    shipping === id ? 'border-brand-yellow bg-brand-yellow/10' : 'border-zinc-700 hover:border-zinc-500'
                  )}
                >
                  <input type="radio" name="shipping" value={id} checked={shipping === id} onChange={() => { setShipping(id); setError(null); }} className="sr-only" />
                  <span className="flex items-center gap-2 font-black"><Icon className="w-5 h-5 text-brand-yellow shrink-0" />{title}</span>
                  <span className="block text-sm text-zinc-300 mt-1"><b className="text-white">{price}</b> · {text}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field label="Your name">
            <input required autoComplete="name" maxLength={200} className={inputClass} {...field('name')} />
          </Field>
          <Field label="WhatsApp number">
            <input required type="tel" autoComplete="tel" placeholder="10-digit number" maxLength={20} aria-invalid={error === 'phone'} aria-describedby="phone-help" className={cn(inputClass, error === 'phone' && 'border-brand-accent')} {...field('phone')} />
            <span id="phone-help" role={error === 'phone' ? 'alert' : undefined} className={cn('block text-sm mt-1.5', error === 'phone' ? 'text-brand-accent font-bold' : 'text-zinc-400')}>
              {error === 'phone' ? 'Please enter your 10-digit mobile number.' : pickup ? 'We message you here to confirm and arrange the pick up.' : 'We message you here to confirm your order.'}
            </span>
          </Field>

          {!pickup && (
            <>
              <Field label="Address">
                <textarea required autoComplete="street-address" rows={2} maxLength={1000} placeholder="House no, street, landmark" className={cn(inputClass, 'h-auto py-3 resize-none')} {...field('address')} />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="City">
                  <input required autoComplete="address-level2" maxLength={100} className={inputClass} {...field('city')} />
                </Field>
                <Field label="PIN code">
                  <input required inputMode="numeric" autoComplete="postal-code" maxLength={7} aria-invalid={error === 'pin'} className={cn(inputClass, error === 'pin' && 'border-brand-accent')} {...field('pin')} />
                  {error === 'pin' && <span role="alert" className="block text-sm mt-1.5 text-brand-accent font-bold">Enter the 6-digit PIN code.</span>}
                </Field>
              </div>
            </>
          )}

          <div className="rounded-md bg-zinc-900 p-4">
            <p className="font-bold">After you press Place order</p>
            <ol className="mt-2 space-y-1 text-sm text-zinc-300 list-decimal pl-5">
              <li>You pay by UPI on the next page.</li>
              <li>We confirm your order on WhatsApp.</li>
              <li>You send your photos and print details in that chat.</li>
            </ol>
          </div>

          {error === 'failed' && (
            <div role="alert" className="rounded-md border border-brand-accent p-4">
              <p className="font-bold">Your order was not placed. Your cart is still saved.</p>
              <p className="text-sm text-zinc-300 mt-1">Please try again, or send it to us on WhatsApp.</p>
              <a
                href={shopWhatsApp(`Hi ARTiE PRINTz, I could not order on the website.\n\n${items.map((i) => `- ${i.name}${[i.option, i.variant, i.size].filter(Boolean).map((v) => `, ${v}`).join('')} x ${i.quantity}`).join('\n')}\n\nName: ${form.name}\n${pickup ? 'Pick up' : 'Delivery'}`)}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 h-11 px-4 rounded-md bg-[#25D366] text-black font-black text-sm"
              >
                <MessageCircle className="w-4 h-4" /> Order on WhatsApp
              </a>
            </div>
          )}

          <div className="fixed bottom-0 inset-x-0 z-40 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[#080808] border-t border-zinc-800 lg:static lg:p-0 lg:border-0 lg:bg-transparent">
            <button disabled={isSubmitting} type="submit" className="w-full h-14 rounded-md bg-brand-yellow text-black font-black text-base flex items-center justify-center gap-3 hover:bg-white transition-colors disabled:opacity-60">
              {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending your order</> : `Place order · ${formatCurrency(totalAmount)}`}
            </button>
          </div>
          <p className="text-sm text-zinc-400">Everything is custom printed, so orders cannot be returned.</p>
        </form>

        <section aria-label="Your order" className="rounded-lg bg-zinc-900 p-4 md:p-5 lg:sticky lg:top-24">
          <h2 className="font-black text-lg">Your order</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex gap-3">
                <img src={item.image} alt="" className="w-12 h-15 rounded object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold leading-tight">{item.name}</p>
                  <p className="text-sm text-zinc-400 mt-0.5">{[`Qty ${item.quantity}`, item.option, item.variant, item.size].filter(Boolean).join(' · ')}</p>
                </div>
                <p className="text-sm font-bold">{formatCurrency(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 pt-4 border-t border-zinc-700 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-zinc-300">Products</dt><dd>{formatCurrency(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-zinc-300">{pickup ? 'Pick up' : 'Delivery'}</dt><dd>{pickup ? 'Free' : formatCurrency(shippingFee)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-brand-yellow"><dt>Promo {code}</dt><dd>-{formatCurrency(discount)}</dd></div>}
            <div className="flex justify-between items-baseline pt-2 font-black"><dt className="text-base">Total</dt><dd className="text-2xl">{formatCurrency(totalAmount)}</dd></div>
          </dl>
        </section>
      </div>
    </div>
  );
}
