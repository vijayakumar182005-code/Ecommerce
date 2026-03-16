import { create } from 'zustand';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  customText?: string;
  typingPrice?: number;
}

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (product: Product, color: string, size: string, customText?: string, typingPrice?: number) => void;
  removeItem: (productId: string, color: string, size: string, customText?: string) => void;
  updateQuantity: (productId: string, color: string, size: string, customText: string | undefined, quantity: number) => void;
  toggleCart: () => void;
  cartTotal: () => number;
  clearCart: () => void;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  isCartOpen: false,
  addItem: (product, color, size, customText, typingPrice) => {
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.product.id === product.id && item.selectedColor === color && item.selectedSize === size && item.customText === customText
      );
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item === existingItem ? { ...item, quantity: item.quantity + 1 } : item
          ),
          isCartOpen: true,
        };
      }
      return { items: [...state.items, { product, quantity: 1, selectedColor: color, selectedSize: size, customText, typingPrice }], isCartOpen: true };
    });
  },
  removeItem: (productId, color, size, customText) => {
    set((state) => ({
      items: state.items.filter(
        (item) => !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size && item.customText === customText)
      ),
    }));
  },
  updateQuantity: (productId, color, size, customText, quantity) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId && item.selectedColor === color && item.selectedSize === size && item.customText === customText
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      ),
    }));
  },
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  cartTotal: () => {
    return get().items.reduce((total, item) => {
      const itemPrice = item.product.price + (item.customText ? (item.typingPrice || 0) : 0);
      return total + itemPrice * item.quantity;
    }, 0);
  },
  clearCart: () => set({ items: [] }),
}));
