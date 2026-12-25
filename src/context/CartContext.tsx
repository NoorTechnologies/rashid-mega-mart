"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { groceryKits } from "@/data/kits";

export type CartItem = {
  kitId: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  hydrated: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (kitId: string) => void;
  removeItem: (kitId: string) => void;
  updateQuantity: (kitId: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);
const STORAGE_KEY = "rashid-mega-mart-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setItems(parsed);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, hydrated]);

  const addItem = useCallback((kitId: string) => {
    setItems((current) => {
      const existing = current.find((item) => item.kitId === kitId);
      if (existing) {
        return current.map((item) =>
          item.kitId === kitId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { kitId, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((kitId: string) => {
    setItems((current) => current.filter((item) => item.kitId !== kitId));
  }, []);

  const updateQuantity = useCallback((kitId: string, quantity: number) => {
    if (quantity < 1) {
      setItems((current) => current.filter((item) => item.kitId !== kitId));
      return;
    }
    setItems((current) =>
      current.map((item) =>
        item.kitId === kitId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      hydrated,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce((total, item) => {
        const kit = groceryKits.find((entry) => entry.id === item.kitId);
        return total + (kit ? kit.price * item.quantity : 0);
      }, 0),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, hydrated, addItem, removeItem, updateQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

