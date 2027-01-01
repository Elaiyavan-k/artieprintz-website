export type ShippingMethod = 'DELIVERY' | 'PICKUP';

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
  size?: string;
  variant?: string;
  option?: string;
  custom_size?: string;
}

export interface OrderInput {
  customer_name: string;
  phone: string;
  shipping: ShippingMethod;
  /** Only for delivery. */
  address?: string;
  promo?: string;
  total: number;
}

export interface PaymentUpdate {
  orderId: number;
  customer_name: string;
  phone: string;
  total: number;
}

export interface BulkInquiry {
  name: string;
  phone: string;
  productType: string;
  quantity: string;
  message: string;
}

async function post(path: string, body: unknown) {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Not received (HTTP ${response.status})`);
  return response.json();
}

/** Sends the order to the shop's Discord through the server. Throws if it was not received. */
export const placeOrder = (order: OrderInput, products: OrderItem[]): Promise<{ id: number }> =>
  post('/api/place-order', { ...order, products });

/** Tells the shop that the customer says they paid. Throws if it was not received. */
export const reportPayment = (payment: PaymentUpdate) => post('/api/payment-update', payment);

/** Sends a bulk order idea to the shop. Throws if it was not received. */
export const sendBulkInquiry = (inquiry: BulkInquiry) => post('/api/commercial-inquiry', inquiry);

/** True for a 10-digit mobile number, with or without 0 or +91 in front. */
export const isMobileNumber = (value: string) => /^(91)?[6-9]\d{9}$/.test(value.replace(/\D/g, '').replace(/^0+/, ''));
