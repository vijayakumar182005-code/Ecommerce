import { create } from 'zustand';
import { products as initialProducts, Product } from '../data/products';

interface ProductsState {
  products: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
}

export const useProducts = create<ProductsState>((set) => ({
  products: initialProducts,
  addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
  removeProduct: (id) => set((state) => ({ products: state.products.filter(p => p.id !== id) })),
  updateProduct: (id, updatedProduct) => set((state) => ({
    products: state.products.map(p => p.id === id ? { ...p, ...updatedProduct } : p)
  })),
}));
