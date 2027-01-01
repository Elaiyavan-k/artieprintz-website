// Vercel Serverless Function — POST /api/place-order
// Sends an order to the shop's Discord channel, which is the only place orders are kept.
// The message is written here from checked fields, so nobody can post their own text.

import { greetingName, isSameSite, longField, phoneNumber, plain, rupees, sendToDiscord, text, whatsAppField } from './_shared.js';

const MAX_ITEMS = 100;

/** Returns the order with only the expected fields, or null if anything is wrong. */
function parseOrder(body) {
  if (!body || typeof body !== 'object') return null;
  const customer_name = text(body.customer_name, 200);
  const phone = phoneNumber(body.phone);
  const pickup = body.shipping === 'PICKUP';
  const address = text(body.address, 5000);
  const { total, products } = body;
  // Pick up needs no address
  if (!customer_name || !phone || (!address && !pickup)) return null;
  const notes = body.notes ? text(body.notes, 2000) : '';
  const promo = body.promo ? text(body.promo, 100) : '';
  if (notes === null || promo === null) return null;
  if (typeof total !== 'number' || !(total >= 0 && total < 1e7)) return null;
  if (!Array.isArray(products) || products.length < 1 || products.length > MAX_ITEMS) return null;

  const items = [];
  for (const p of products) {
    const product_id = text(p?.product_id, 200);
    const product_name = text(p?.product_name, 300);
    if (!product_id || !product_name) return null;
    if (!Number.isInteger(p.quantity) || p.quantity < 1 || p.quantity > 100000) return null;
    if (typeof p.price !== 'number' || !(p.price >= 0 && p.price < 1e7)) return null;
    const item = { product_id, product_name, quantity: p.quantity, price: p.price };
    for (const key of ['size', 'variant', 'option', 'custom_size']) {
      if (p[key] === undefined || p[key] === null || p[key] === '') continue;
      const value = text(p[key], 300);
      if (!value) return null;
      item[key] = value;
    }
    items.push(item);
  }
  return { customer_name, phone, pickup, address, notes, promo, total, products: items };
}

function describeItem(p) {
  const details = [p.size, p.variant, p.option, p.custom_size].filter(Boolean).join(', ');
  return `• ${p.product_name}${details ? ` (${details})` : ''} x${p.quantity} @ ${rupees(p.price)}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!isSameSite(req)) return res.status(403).json({ error: 'Forbidden' });

  const order = parseOrder(req.body);
  if (!order) return res.status(400).json({ error: 'Invalid order' });

  const id = Date.now();
  const sent = await sendToDiscord({
    title: order.pickup ? '🚨 NEW ORDER: PICK UP' : '🚨 NEW ORDER: DELIVERY',
    color: 0x000000,
    fields: [
      { name: 'Order ID', value: String(id), inline: true },
      { name: 'Customer', value: plain(order.customer_name), inline: true },
      { name: 'Phone', value: plain(order.phone), inline: true },
      ...(order.pickup
        ? [{ name: 'Pick up', value: 'Contact the customer to arrange the pick up.' }]
        : longField('Address', order.address)),
      { name: 'Total', value: rupees(order.total), inline: true },
      { name: 'Payment', value: 'Not paid yet', inline: true },
      ...(order.promo ? [{ name: 'Promo', value: plain(order.promo), inline: true }] : []),
      ...longField('Items', order.products.map(describeItem).join('\n')),
      ...(order.notes ? longField('Notes', order.notes) : []),
      ...whatsAppField(
        'Confirm with the customer',
        order.phone,
        `Hi ${greetingName(order.customer_name)}, this is ARTiE PRINTz. We received your order #${id} for ${rupees(order.total)} (${order.pickup ? 'pick up' : 'delivery'}).\n\nPayment status: not received yet.\n\nPlease send your photos, or your idea for the print, in this chat.`
      ),
    ],
  });
  // Discord is the only record of an order, so never confirm one it did not accept.
  if (!sent) return res.status(502).json({ error: 'Order not received' });

  return res.status(200).json({ id });
}
