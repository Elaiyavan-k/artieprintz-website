// Shared by the functions in this folder. Vercel does not publish files starting with "_".

/** Trimmed text, or null if it is missing or too long. */
export const text = (value, max) =>
  typeof value === 'string' && value.trim() && value.length <= max ? value.trim() : null;

/** Any normal way of writing a phone number, with at least 6 digits. */
export function phoneNumber(value) {
  const phone = text(value, 50);
  return phone && phone.replace(/\D/g, '').length >= 6 ? phone : null;
}

/** Browsers always send Origin on a POST, so this stops other websites from using an endpoint. */
export function isSameSite(req) {
  try {
    return new URL(req.headers.origin).host === req.headers.host;
  } catch {
    return false;
  }
}

/** Shows customer text literally in Discord: no links, formatting or pings. */
export const plain = (value) => value.replace(/[\\*_~`|>#[\]()<@:]/g, '\\$&');

export const rupees = (amount) => `₹${amount.toLocaleString('en-IN')}`;

/**
 * A Discord field with a link that opens WhatsApp to the customer, with the message already typed.
 * Empty if the number cannot be an Indian or international mobile number.
 */
export function whatsAppField(name, phone, message) {
  let digits = phone.replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length < 11 || digits.length > 15) return [];
  // Round brackets would end the Discord link early
  const typed = encodeURIComponent(message).replace(/[()]/g, (c) => (c === '(' ? '%28' : '%29'));
  return [{ name, value: `[Open WhatsApp chat](https://wa.me/${digits}?text=${typed})` }];
}

/** A short name to greet the customer with, safe to put in a link. */
export const greetingName = (name) => [...name.replace(/\s+/g, ' ')].slice(0, 30).join('');

/** One or more embed fields. Long text is split, never cut off (Discord allows 1024 per field). */
export function longField(name, value) {
  const parts = [];
  let part = '';
  for (const piece of plain(value).match(/\\?[\s\S]/gu)) {
    if (part.length + piece.length > 1000) {
      parts.push(part);
      part = '';
    }
    part += piece;
  }
  parts.push(part);
  return parts.map((text, i) => ({ name: i ? `${name} (continued)` : name, value: text }));
}

async function post(webhookUrl, embed) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ embeds: [embed], allowed_mentions: { parse: [] } }),
        signal: AbortSignal.timeout(4000),
      });
      if (response.ok) return true;
      console.error('[Discord] Webhook error:', response.status);
    } catch (error) {
      console.error('[Discord] Could not send:', error.name);
    }
    if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  return false;
}

/**
 * Sends a message to the shop's channel, over several messages if it is too long for one.
 * Returns true only if Discord accepted all of it.
 */
export async function sendToDiscord({ title, color, fields }) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('[Discord] DISCORD_WEBHOOK_URL env var is missing');
    return false;
  }
  // Discord allows 25 fields and 6000 characters per message.
  const pages = [[]];
  let size = 0;
  for (const field of fields) {
    const length = field.name.length + field.value.length;
    if (pages.at(-1).length === 25 || size + length > 5500) {
      pages.push([]);
      size = 0;
    }
    pages.at(-1).push(field);
    size += length;
  }
  const timestamp = new Date().toISOString();
  for (const [i, page] of pages.entries()) {
    const heading = pages.length > 1 ? `${title} (${i + 1}/${pages.length})` : title;
    if (!(await post(webhookUrl, { title: heading, color, fields: page, timestamp }))) return false;
  }
  return true;
}
