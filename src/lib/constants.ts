
export type Category = 'GIFT' | 'POSTER' | 'POLAROID' | 'TSHIRT' | 'FRAME' | 'MAGAZINE';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  images?: string[]; // Multiple images for gallery
  sizes?: string[];
  variants?: string[];
  options?: string[];
  priceMap?: Record<string, number>;
  seoName?: string; // Name used in the Google title, e.g. "Custom Wall Poster Printing". Falls back to 'name'
  badge?: 'New' | 'Best seller'; // Small label on the product photo
  ogImage?: string; // JPG preview for WhatsApp/Instagram/Facebook shares
}

// PRODUCTS CONFIGURATION
// To change product images: Replace the 'image' URL with your own link (e.g. from postimages.org or unsplash)
// To add new products: Copy a product object and give it a unique 'id'
export const PRODUCTS: Product[] = [
  {
    id: 'personalized-memory-box',
    seoName: 'Personalized Memory Box Gift Combo',
    ogImage: '/og/personalized-memory-box.jpg',
    name: 'MEMORY BOX',
    category: 'GIFT',
    description: 'A box full of memories, made from your own photos. Inside the gift box: a 4-page personalised magazine, 10 polaroids and 1 photo strip. Send your photos on WhatsApp.',
    price: 399,
    image: '/images/gift/memory-box.webp',
    badge: 'New'
  },
  {
    id: 'personalized-photo-calendar',
    seoName: 'Personalized Photo Calendar',
    ogImage: '/og/personalized-photo-calendar.jpg',
    name: 'PHOTO CALENDAR',
    category: 'GIFT',
    description: '12 months, 12 memories, one special gift. A personalised calendar with your own photo for every month. Send your 12 photos on WhatsApp.',
    price: 299,
    image: '/images/gift/photo-calendar.webp'
  },
  {
    id: 'anime-posters-naruto',
    seoName: 'Custom Wall Poster Printing (A5, A4, A3)',
    ogImage: '/og/anime-posters-naruto.jpg',
    name: 'SINGLE WALL POSTER',
    category: 'POSTER',
    description: 'A single custom-printed wall poster. High-resolution finish.',
    price: 49,
    image: '/images/poster/main.webp',
    images: [
      '/images/poster/sevem.webp',
      '/images/poster/own.webp',
      '/images/mag/sizechart.webp'
    ],
    sizes: ['A5', 'A4', 'A3'],
    priceMap: {
      'A5': 49,
      'A4': 69,
      'A3': 99
    }
  },
  {
    id: 'custom-wall-posters-pack-3',
    seoName: 'Custom Wall Posters – Pack of 3',
    ogImage: '/og/custom-wall-posters-pack-3.jpg',
    name: '3 WALL POSTER PACK',
    category: 'POSTER',
    description: 'A curated set of 3 custom wall posters. High-quality print.',
    price: 99,
    image: '/images/poster/five.webp',
    images: [
      '/images/poster/five.webp',
      '/images/poster/own.webp',
      '/images/mag/sizechart.webp'
    ],
    sizes: ['A5', 'A4', 'A3'],
    priceMap: {
      'A5': 99,
      'A4': 149,
      'A3': 199
    }
  },
  {
    id: 'custom-wall-posters-pack-5',
    seoName: 'Custom Wall Posters – Pack of 5',
    ogImage: '/og/custom-wall-posters-pack-5.jpg',
    name: '5 WALL POSTER PACK',
    category: 'POSTER',
    description: 'A curated set of 5 custom wall posters. Perfect for wall galleries.',
    price: 199,
    image: '/images/poster/four.webp',
    images: [
      '/images/poster/four.webp',
      '/images/poster/own.webp',
      '/images/mag/sizechart.webp'
    ],
    sizes: ['A5', 'A4', 'A3'],
    priceMap: {
      'A5': 199,
      'A4': 299,
      'A3': 399
    }
  },
  {
    id: 'custom-wall-posters-pack-10',
    seoName: 'Custom Wall Posters – Pack of 10',
    ogImage: '/og/custom-wall-posters-pack-10.jpg',
    name: '10 WALL POSTER PACK',
    category: 'POSTER',
    description: 'Massive collection of 10 custom wall posters for enthusiasts.',
    price: 299,
    image: '/images/poster/three.webp',
    images: [
      '/images/poster/three.webp',
      '/images/poster/own.webp',
      '/images/mag/sizechart.webp'
    ],
    sizes: ['A5', 'A4'],
    priceMap: {
      'A5': 299,
      'A4': 499
    }
  },
  {
    id: 'custom-wall-posters-pack-15',
    seoName: 'Custom Wall Posters – Pack of 15',
    ogImage: '/og/custom-wall-posters-pack-15.jpg',
    name: '15 WALL POSTER PACK',
    category: 'POSTER',
    description: 'The ultimate 15 custom wall poster collection for serious collectors.',
    price: 399,
    image: '/images/poster/one.webp',
    images: [
      '/images/poster/one.webp',
      '/images/poster/own.webp',
      '/images/mag/sizechart.webp'
    ],
    sizes: ['A5', 'A4'],
    priceMap: {
      'A5': 399,
      'A4': 599
    }
  },
  {
    id: 'custom-luxury-magazine-prints',
    seoName: 'Personalized Photo Magazine',
    ogImage: '/og/custom-luxury-magazine-prints.jpg',
    name: 'CUSTOM MAGAZINE PRINTS',
    category: 'MAGAZINE',
    description: 'Your life, printed as a custom luxury magazine.',
    price: 299,
    image: '/images/mag/lve.webp',
    images: [
      '/images/mag/main.webp',
      '/images/mag/pall.webp',
      '/images/mag/real.webp'
    ],
    options: ['4 Pages', '8 Pages', '12 Pages'],
    priceMap: {
      '4 Pages': 299,
      '8 Pages': 449,
      '12 Pages': 599
    }
  },
  {
    id: 'custom-polaroid-prints-online',
    badge: 'Best seller',
    seoName: 'Custom Polaroid Prints Online',
    ogImage: '/og/custom-polaroid-prints-online.jpg',
    name: 'CUSTOM POLAROID PRINTS',
    category: 'POLAROID',
    description: 'Classic custom polaroid style prints of your favorite photos.',
    price: 150,
    image: '/images/polaroid/sample.webp',
    images: [
      '/images/polaroid/maine.webp',
      '/images/polaroid/custom.webp',
      '/images/polaroid/sizechart.webp'
    ],
    options: ['10 Photos', '15 Photos', '20 Photos', '30 Photos'],
    priceMap: {
      '10 Photos': 150,
      '15 Photos': 200,
      '20 Photos': 249,
      '30 Photos': 349
    }
  },
  {
    id: 'custom-photo-frame-chennai',
    seoName: 'Custom Photo Frames in Chennai',
    ogImage: '/og/custom-photo-frame-chennai.jpg',
    name: 'CUSTOM CLASSIC FRAMES',
    category: 'FRAME',
    description: 'High-quality custom frames to preserve your memories.',
    price: 299,
    image: '/images/frame/out.webp',
    images: [
      '/images/frame/main.webp',
      '/images/frame/black.webp',
      '/images/frame/chart.webp'

    ],
    sizes: ['A5 Frame', 'A4 Frame', 'A3 Frame'],
    priceMap: {
      'A5 Frame': 299,
      'A4 Frame': 499,
      'A3 Frame': 699
    }
  },

  {
    id: 'custom-couple-tshirt',
    badge: 'Best seller',
    seoName: 'Only You Couple T-Shirt',
    ogImage: '/og/custom-couple-tshirt.jpg',
    name: 'ONLY YOU T-SHIRT',
    category: 'TSHIRT',
    description: 'Choose your fit and finish: Normal, Oversized or Acid Washed. Available in multiple sizes. Coordinate design via WhatsApp.',
    price: 499,
    image: '/images/t-shirt/couple/two.webp',
    images: [
      '/images/t-shirt/couple/only.webp',
      '/images/t-shirt/couple/two.webp',
      '/images/t-shirt/over.webp'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: ['Normal', 'Oversized', 'Acid Washed'],
    priceMap: {
      'Normal': 499,
      'Oversized': 599,
      'Acid Washed': 699
    }
  },
  {
    id: 'spider-man-custom-tshirt',
    seoName: 'Spider-Man T-Shirt',
    ogImage: '/og/spider-man-custom-tshirt.jpg',
    name: 'SPIDER MAN T-SHIRT',
    category: 'TSHIRT',
    description: 'Premium heavy cotton t-shirt with your custom design. Coordinate design via WhatsApp.',
    price: 699,
    image: '/images/t-shirt/spider/artboard-2.webp',
    images: [
      '/images/t-shirt/spider/artboard-1.webp',
      '/images/t-shirt/spider/artboard-2.webp',
      '/images/t-shirt/over.webp'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 'normal-custom-tshirt',
    seoName: 'Custom Printed T-Shirt',
    ogImage: '/og/normal-custom-tshirt.jpg',
    name: 'NORMAL CUSTOM T-SHIRT',
    category: 'TSHIRT',
    description: 'Premium heavy cotton t-shirt with your custom design. Coordinate design via WhatsApp.',
    price: 499,
    image: '/images/t-shirt/normal/main.webp',
    images: [
      '/images/t-shirt/normal/main.webp',
      '/images/t-shirt/normal.webp'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']

  },

  {
    id: 'oversized-custom-tshirt',
    seoName: 'Custom Oversized T-Shirt',
    ogImage: '/og/oversized-custom-tshirt.jpg',
    name: 'OVERSIZED CUSTOM T-SHIRT',
    category: 'TSHIRT',
    description: 'Relaxed fit heavyweight cotton tee with your custom design. Coordinate design via WhatsApp.',
    price: 599,
    image: '/images/t-shirt/over/single.webp',
    images: [
      '/images/t-shirt/over/see.webp',
      '/images/t-shirt/over/single.webp',
      '/images/t-shirt/over.webp'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 'acid-washed-custom-tshirt',
    seoName: 'Custom Acid Wash T-Shirt',
    ogImage: '/og/acid-washed-custom-tshirt.jpg',
    name: 'ACID WASHED CUSTOM T-SHIRT',
    category: 'TSHIRT',
    description: 'Vintage finish acid washed premium tee with your custom design. Coordinate design via WhatsApp.',
    price: 699,
    image: '/images/t-shirt/acid/one.webp',
    images: [
      '/images/t-shirt/acid/one.webp',
      '/images/t-shirt/acid/acid3.webp',
      '/images/t-shirt/over.webp'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  }
];

export const CATEGORIES = [
  { id: 'POSTER', slug: 'posters', label: 'Wall Posters', image: '/images/frame/wallposter.webp' },
  { id: 'FRAME', slug: 'photo-frames', label: 'Frames', image: '/images/frame/framesss.webp' },
  { id: 'POLAROID', slug: 'polaroids', label: 'Polaroids', image: '/images/polaroid/mainp.webp' },
  { id: 'MAGAZINE', slug: 'magazines', label: 'Magazines', image: '/images/mag.webp' },
  { id: 'GIFT', slug: 'gifts', label: 'Gifts', image: '/images/gift/memory-box.webp' },
  { id: 'TSHIRT', slug: 't-shirts', label: 'T-Shirts', image: '/images/t-shirt/maint.webp' }
];

// Delivery price in rupees for one order. Every page uses this. Pick up is free.
export const DELIVERY_FEE = 50;

// Shown at the top of the main page, in this order
export const NEW_LAUNCH_ID = 'personalized-memory-box';
export const BEST_SELLER_IDS = ['custom-polaroid-prints-online', 'custom-couple-tshirt', 'personalized-memory-box'];
