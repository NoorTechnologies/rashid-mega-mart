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

const validKitIds = new Set(groceryKits.map((kit) => kit.id));

function resolveKitId(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;

  const normalized = value.trim();

  const kit = groceryKits.find(
    (entry) => entry.id === normalized || entry.slug === normalized
  );

  return kit?.id ?? null;
}

function normalizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];

  const quantities = new Map<string, number>();

  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;

    const item = entry as Record<string, unknown>;
    const kitId = resolveKitId(
      item.kitId ?? item.kitSlug ?? item.slug ?? item.id
    );

    const quantity = Number(item.quantity);

    if (
      !kitId ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1
    ) {
      continue;
    }

    const currentQuantity = quantities.get(kitId) ?? 0;
    const nextQuantity = currentQuantity + quantity;

    if (Number.isSafeInteger(nextQuantity)) {
      quantities.set(kitId, nextQuantity);
    }
  }

  return Array.from(quantities, ([kitId, quantity]) => ({
    kitId,
    quantity,
  }));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore persisted cart after client hydration.
        setItems(normalizeCart(parsed));
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
      setItems([]);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [items, hydrated]);

  const addItem = useCallback((value: string) => {
    const kitId = resolveKitId(value);
    if (!kitId) return;

    setItems((current) => {
      const existing = current.find((item) => item.kitId === kitId);

      if (existing) {
        if (!Number.isSafeInteger(existing.quantity + 1)) return current;

        return current.map((item) =>
          item.kitId === kitId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { kitId, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((value: string) => {
    const kitId = resolveKitId(value);
    if (!kitId) return;

    setItems((current) =>
      current.filter((item) => item.kitId !== kitId)
    );
  }, []);

  const updateQuantity = useCallback(
    (value: string, quantity: number) => {
      const kitId = resolveKitId(value);
      if (!kitId) return;

      if (!Number.isSafeInteger(quantity) || quantity < 1) {
        setItems((current) =>
          current.filter((item) => item.kitId !== kitId)
        );
        return;
      }

      setItems((current) =>
        current.map((item) =>
          item.kitId === kitId ? { ...item, quantity } : item
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo(() => {
    const validItems = items.filter(
      (item) =>
        validKitIds.has(item.kitId) &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0
    );

    return {
      items: validItems,
      hydrated,
      itemCount: validItems.reduce(
        (total, item) => total + item.quantity,
        0
      ),
      subtotal: validItems.reduce((total, item) => {
        const kit = groceryKits.find(
          (entry) => entry.id === item.kitId
        );

        return total + (kit ? kit.price * item.quantity : 0);
      }, 0),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [items, hydrated, addItem, removeItem, updateQuantity, clearCart]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}