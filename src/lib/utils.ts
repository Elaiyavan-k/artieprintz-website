import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Price for the chosen option, style or size. Options count first, then style, then size. */
export function priceFor(
  product: { price: number; priceMap?: Record<string, number> },
  choice: { option?: string; variant?: string; size?: string }
) {
  return product.priceMap?.[choice.option || choice.variant || choice.size || ''] ?? product.price;
}
