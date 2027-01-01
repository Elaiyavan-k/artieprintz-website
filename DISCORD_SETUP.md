# DISCORD SETUP GUIDE

Orders and bulk inquiries are sent to a Discord channel. **That channel is the only record of an order**: there is no database or admin page. Do not delete order messages until the order is finished, and keep the channel private, because messages contain names, phone numbers and addresses.

## 1. Create the webhook

1. In Discord, open your orders channel's **Settings > Integrations > Webhooks**.
2. Create a webhook and copy its URL.

The old webhook URL was committed to git, so delete that webhook and use a new one. Anyone who has a webhook URL can post to the channel.

## 2. Add it to the site

**Vercel:** in **Settings > Environment Variables**, set `DISCORD_WEBHOOK_URL` for Production, then redeploy. Do this *before* pushing the new code. Delete these if they exist: `VITE_ADMIN_PASSWORD`, `ADMIN_PASSWORD`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_PROJECT_ID`.

**Your computer:** put it in `.env`, which is not stored in git:

```env
DISCORD_WEBHOOK_URL="your-discord-webhook-url"
```

Never add a `VITE_` prefix to it. Everything starting with `VITE_` is published in the site's JavaScript.

To test orders on your computer, run `npm run dev` and open the address it prints. Test orders go to your real channel.

## What you receive

- **New order**: says pick up or delivery, what to print and the total. **Open WhatsApp chat** opens a chat with the customer, with a confirmation already typed.
- **Customer says they paid**: check in your UPI app that the money arrived, then use its link to confirm the payment to the customer.
- **Bulk inquiry**: products, quantity and idea, with a link to send your quote.

WhatsApp messages are not sent automatically. Open the link, check the text and press send.

## 3. Check it works

Place a test order on the live site. The order number on screen must match the **Order ID** in Discord.

If Discord cannot be reached, the customer is told that the order was not placed and is given your WhatsApp number. Their cart is kept.
