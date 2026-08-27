import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { byId, type Product } from '../data/products';

export type CartLine = { productId: string; color: string; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product, color: string, qty?: number) => void;
  remove: (productId: string, color: string) => void;
  setQty: (productId: string, color: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'zenikly-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const add = (product: Product, color: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === product.id && l.color === color);
      if (existing) {
        return prev.map((l) => (l === existing ? { ...l, qty: l.qty + qty } : l));
      }
      return [...prev, { productId: product.id, color, qty }];
    });
  };

  const remove = (productId: string, color: string) => {
    setLines((prev) => prev.filter((l) => !(l.productId === productId && l.color === color)));
  };

  const setQty = (productId: string, color: string, qty: number) => {
    setLines((prev) => prev.map((l) => (l.productId === productId && l.color === color ? { ...l, qty: Math.max(1, qty) } : l)));
  };

  const clear = () => setLines([]);

  const count = useMemo(() => lines.reduce((a, l) => a + l.qty, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((a, l) => a + (byId(l.productId)?.price ?? 0) * l.qty, 0),
    [lines],
  );

  return (
    <CartContext.Provider value={{ lines, count, subtotal, add, remove, setQty, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
