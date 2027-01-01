// Vercel Serverless Function — POST /api/commercial-inquiry
// Sends the bulk inquiry form to Discord.

import { greetingName, isSameSite, longField, phoneNumber, plain, sendToDiscord, text, whatsAppField } from './_shared.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!isSameSite(req)) return res.status(403).json({ error: 'Forbidden' });

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = text(body.name, 200);
  const phone = phoneNumber(body.phone);
  const email = body.email ? text(body.email, 254) : '';
  const product = text(body.productType, 300);
  const quantity = text(body.quantity, 100);
  const message = body.message ? text(body.message, 5000) : 'No message provided';
  if (!name || !phone || (email !== '' && !email?.includes('@')) || !product || !quantity || !message) {
    return res.status(400).json({ error: 'Invalid inquiry' });
  }

  const sent = await sendToDiscord({
    title: 'New Bulk/Commercial Inquiry',
    color: 0xff6b4a,
    fields: [
      { name: 'Name', value: plain(name), inline: true },
      { name: 'Phone', value: plain(phone), inline: true },
      ...(email ? [{ name: 'Email', value: plain(email), inline: true }] : []),
      { name: 'Product', value: plain(product), inline: true },
      { name: 'Quantity', value: plain(quantity), inline: true },
      ...longField('Idea', message),
      ...whatsAppField(
        'Send a quote',
        phone,
        `Hi ${greetingName(name)}, this is ARTiE PRINTz. Thanks for your bulk order idea (${product}, quantity ${quantity}). `
      ),
    ],
  });
  return res.status(sent ? 200 : 502).json({ success: sent });
}
