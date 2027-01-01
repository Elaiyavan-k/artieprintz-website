import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PRODUCTS } from '../lib/constants';

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface WishlistStore {
  items: WishlistItem[];
  addItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  toggleItem: (item: WishlistItem) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        set((state) => {
          if (state.items.find((i) => i.id === item.id)) return state;
          return { items: [...state.items, item] };
        });
      },
      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }));
      },
      isInWishlist: (id) => {
        return get().items.some((i) => i.id === id);
      },
      toggleItem: (item) => {
        const { items, addItem, removeItem } = get();
        if (items.some((i) => i.id === item.id)) {
          removeItem(item.id);
        } else {
          addItem(item);
        }
      },
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'wishlist-storage',
      // Drop saved items that are no longer sold
      merge: (saved, current) => ({
        ...current,
        items: ((saved as Partial<typeof current>)?.items ?? []).filter((i) =>
          PRODUCTS.some((p) => p.id === i.id)
        ),
      }),
    }
  )
);
