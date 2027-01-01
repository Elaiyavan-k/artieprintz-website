// Vercel Serverless Function — POST /api/payment-update
// Tells the shop that a customer pressed "I have paid". It is the customer's word, not proof of
// payment, so the message always asks the shop to check its UPI app.

import { greetingName, isSameSite, phoneNumber, plain, rupees, sendToDiscord, text, whatsAppField } from './_shared.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!isSameSite(req)) return res.status(403).json({ error: 'Forbidden' });

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const { orderId, total } = body;
  const name = text(body.customer_name, 200);
  const phone = phoneNumber(body.phone);
  const validId = Number.isSafeInteger(orderId) && orderId > 1e12 && orderId < 1e13;
  const validTotal = typeof total === 'number' && total >= 0 && total < 1e7;
  if (!validId || !validTotal || !name || !phone) return res.status(400).json({ error: 'Invalid payment update' });

  const sent = await sendToDiscord({
    title: '💰 CUSTOMER SAYS THEY PAID',
    color: 0xffdf1f,
    fields: [
      { name: 'Order ID', value: String(orderId), inline: true },
      { name: 'Customer', value: plain(name), inline: true },
      { name: 'Phone', value: plain(phone), inline: true },
      { name: 'Amount', value: rupees(total), inline: true },
      { name: 'Before you print', value: 'Check in your UPI app that the money arrived.' },
      ...whatsAppField(
        'After you checked the payment',
        phone,
        `Hi ${greetingName(name)}, this is ARTiE PRINTz. Your order #${orderId} is confirmed.\n\nPayment status: ${rupees(total)} received.\n\nPlease send your photos, or your idea for the print, in this chat.`
      ),
    ],
  });
  return res.status(sent ? 200 : 502).json({ success: sent });
}
