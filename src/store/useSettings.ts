import { create } from 'zustand';

interface SettingsState {
  mainImage: string;
  shippingPrice: number;
  typingPrice: number;
  setMainImage: (url: string) => void;
  setShippingPrice: (price: number) => void;
  setTypingPrice: (price: number) => void;
}

export const useSettings = create<SettingsState>((set) => ({
  mainImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop',
  shippingPrice: 1200,
  typingPrice: 500,
  setMainImage: (url) => set({ mainImage: url }),
  setShippingPrice: (price) => set({ shippingPrice: price }),
  setTypingPrice: (price) => set({ typingPrice: price }),
}));
