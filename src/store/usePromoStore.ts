import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface PromoStore {
  code: string;
  discount: number;
  setPromo: (code: string, discount: number) => void;
  clearPromo: () => void;
}

export const usePromoStore = create<PromoStore>()(
  persist(
    (set) => ({
      code: '',
      discount: 0,
      setPromo: (code, discount) => set({ code, discount }),
      clearPromo: () => set({ code: '', discount: 0 }),
    }),
    {
      name: 'promo-storage',
    }
  )
);
