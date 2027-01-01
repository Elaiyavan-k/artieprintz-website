import express from 'express';
// @ts-ignore -- plain JS, shared with Vercel
import placeOrder from './api/place-order.js';
// @ts-ignore
import paymentUpdate from './api/payment-update.js';
// @ts-ignore
import commercialInquiry from './api/commercial-inquiry.js';

/** The same order handlers that Vercel runs in production, for running the site on this computer. */
export function createApi() {
  const api = express();
  api.use('/api', express.json());
  api.post('/api/place-order', placeOrder);
  api.post('/api/payment-update', paymentUpdate);
  api.post('/api/commercial-inquiry', commercialInquiry);
  return api;
}
