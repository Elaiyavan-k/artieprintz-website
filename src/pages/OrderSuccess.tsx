import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { Check, Copy, Loader2, MessageCircle, Smartphone } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { shopWhatsApp, UPI_ID, upiLink, WHATSAPP_DISPLAY } from '../lib/site';
import { reportPayment, type ShippingMethod } from '../services/orders';
import type { CartItem } from '../store/useCartStore';

interface PlacedOrder {
  orderId: number;
  items: CartItem[];
  total: number;
  customerName: string;
  phone: string;
  shipping: ShippingMethod;
  payment?: 'PAID' | 'LATER';
}

function Step({ n, title, done, children }: { n: number; title: string; done?: boolean; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[2.25rem_1fr] gap-x-3 md:gap-x-4">
      <span className={cn('w-9 h-9 rounded-full flex items-center justify-center font-black', done ? 'bg-brand-yellow text-black' : 'border-2 border-brand-yellow text-brand-yellow')}>
        {done ? <Check className="w-5 h-5" aria-label="Done" /> : n}
      </span>
      <div className="min-w-0 pb-8">
        <h2 className="text-xl font-black leading-9">{title}</h2>
        {children}
      </div>
    </li>
  );
}

/** After the order is placed: pay, say so, then send the photos on WhatsApp. */
export default function OrderSuccess() {
  const order = useLocation().state as PlacedOrder | null;
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const celebrated = useRef(false);
  const busy = useRef(false); // Locks at once, so a double tap cannot send twice

  useEffect(() => {
    if (!order || order.payment || celebrated.current) return;
    celebrated.current = true;
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.5 }, colors: ['#FFDF1F', '#ffffff'], disableForReducedMotion: true });
  }, [order]);

  if (!order?.orderId) return <Navigate to="/shop" />;

  // Kept in the page's history, so the choice is still there after the customer returns from the UPI app
  const setPayment = (payment: PlacedOrder['payment']) => navigate('.', { replace: true, state: { ...order, payment } });

  const handlePaid = async () => {
    if (busy.current) return;
    busy.current = true;
    setSending(true);
    // The WhatsApp message in step 3 also says it, so a failed alert does not stop the customer
    await reportPayment({ orderId: order.orderId, customer_name: order.customerName, phone: order.phone, total: order.total })
      .catch((err) => console.error('Payment update not sent:', err));
    setSending(false);
    setPayment('PAID');
  };

  const pickup = order.shipping === 'PICKUP';
  const message = [
    'Hi ARTiE PRINTz, I placed an order. Please confirm it.',
    `Order: #${order.orderId}\nName: ${order.customerName}`,
    order.items.map((i) => `- ${[i.name, i.option, i.variant, i.size].filter(Boolean).join(', ')} x ${i.quantity}`).join('\n'),
    `Total: ${formatCurrency(order.total)}\nPayment: ${order.payment === 'PAID' ? 'Paid by UPI (screenshot attached)' : 'Not paid yet'}\n${pickup ? 'Pick up: please tell me when and where' : 'Delivery'}`,
    'My photos and details for the print:',
  ].join('\n\n');

  return (
    <div className="px-4 md:px-8 pt-8 md:pt-12 pb-16 max-w-2xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic uppercase leading-none">
        We got your <span className="text-brand-yellow">order</span>
      </h1>
      <p className="mt-3 text-zinc-300">Order #{order.orderId} · {pickup ? 'Pick up' : 'Delivery'} · {formatCurrency(order.total)}</p>

      <ol className="mt-8">
        <Step n={1} title={`Pay ${formatCurrency(order.total)}`} done={order.payment === 'PAID'}>
          {order.payment !== 'PAID' && (
            <div className="mt-2">
              <a href={upiLink(order.total, order.orderId)} className="lg:hidden h-14 rounded-md bg-brand-yellow text-black font-black flex items-center justify-center gap-2">
                <Smartphone className="w-5 h-5" /> Open my UPI app
              </a>
              <div className="hidden lg:flex items-center gap-5">
                <div className="p-3 bg-white rounded-lg"><QRCodeSVG value={upiLink(order.total, order.orderId)} size={168} level="M" title="UPI payment QR code" /></div>
                <p className="text-zinc-300 max-w-56">Scan this with GPay, PhonePe, Paytm or any UPI app. The amount is already filled in.</p>
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-md bg-zinc-900 pl-4 pr-1.5 min-h-14">
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-400">UPI ID</span>
                  <span className="block font-bold text-sm break-all select-all">{UPI_ID}</span>
                </span>
                <button
                  onClick={() => navigator.clipboard.writeText(UPI_ID).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })}
                  className="ml-auto shrink-0 h-11 px-4 rounded bg-zinc-800 hover:bg-zinc-700 text-sm font-bold flex items-center gap-2"
                >
                  {copied ? <><Check className="w-4 h-4" /> Copied</> : <><Copy className="w-4 h-4" /> Copy</>}
                </button>
              </div>
            </div>
          )}
        </Step>

        <Step n={2} title="Tell us if you paid" done={!!order.payment}>
          {order.payment ? (
            <p className="text-zinc-300">
              {order.payment === 'PAID' ? 'Thank you. We will check the payment and confirm it on WhatsApp.' : 'No problem. We start printing after the payment.'}
              {order.payment === 'LATER' && <button onClick={handlePaid} disabled={sending} className="block min-h-11 font-bold text-white underline underline-offset-4">I have paid now</button>}
            </p>
          ) : (
            <div className="mt-2 grid grid-cols-2 gap-3">
              <button onClick={handlePaid} disabled={sending} className="h-12 rounded-md bg-white text-black font-black text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                {sending ? <Loader2 className="w-5 h-5 animate-spin" aria-label="Sending" /> : 'I have paid'}
              </button>
              <button onClick={() => setPayment('LATER')} disabled={sending} className="h-12 rounded-md border border-zinc-600 font-black text-sm hover:border-white">I will pay later</button>
            </div>
          )}
        </Step>

        <Step n={3} title="Confirm on WhatsApp">
          <p className="text-zinc-300">
            Press the button and send the message. We confirm your order there. In the same chat, send {order.payment === 'PAID' ? 'your payment screenshot and ' : ''}the photos to print, or tell us what you want printed.
          </p>
          <a href={shopWhatsApp(message)} target="_blank" rel="noreferrer" className="mt-3 h-14 rounded-md bg-[#25D366] text-black font-black flex items-center justify-center gap-2 hover:brightness-110">
            <MessageCircle className="w-5 h-5" /> Open WhatsApp chat
          </a>
        </Step>
      </ol>

      <div className="rounded-lg bg-zinc-900 p-5">
        <h2 className="font-black">What happens next</h2>
        <p className="mt-1 text-zinc-300">
          We message you on WhatsApp at {order.phone} to confirm your order and payment{pickup ? ', and to arrange the pick up' : ''}.
        </p>
        <p className="mt-3 text-sm text-zinc-400">{pickup ? 'Questions about the pick up?' : 'Questions?'} Call <a href="tel:+919962200444" className="text-white font-bold underline underline-offset-4">{WHATSAPP_DISPLAY}</a></p>
      </div>
      <Link to="/" className="mt-6 inline-flex items-center min-h-11 font-bold underline underline-offset-4">Continue shopping</Link>
    </div>
  );
}
