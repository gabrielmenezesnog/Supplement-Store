"use client";

import { CART_ITEM_LIMIT, SESSION_KEYS } from "@/constants";
import type { CartContextValue, CartItem, CartState } from "@/types/cart";
import type { Product } from "@/types/product";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type CartProviderProps = {
  children: React.ReactNode;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: CartProviderProps) {
  const [state, setState] = useState<CartState>(() => {
    if (typeof window === "undefined") {
      return { items: [] };
    }
    const stored = sessionStorage.getItem(SESSION_KEYS.cart);
    if (stored) {
      try {
        return JSON.parse(stored) as CartState;
      } catch {
        return { items: [] };
      }
    }
    return { items: [] };
  });
  const [isHydrated] = useState(typeof window !== "undefined");

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    sessionStorage.setItem(SESSION_KEYS.cart, JSON.stringify(state));
  }, [state, isHydrated]);

  const addItem = (product: Product) => {
    setState((previous) => {
      if (previous.items.some((item) => item.product.id === product.id)) {
        return previous;
      }
      const nextItem: CartItem = {
        product,
        quantity: CART_ITEM_LIMIT,
      };
      return {
        items: [...previous.items, nextItem],
      };
    });
  };

  const removeItem = (productId: number) => {
    setState((previous) => ({
      items: previous.items.filter((item) => item.product.id !== productId),
    }));
  };

  const clear = () => setState({ items: [] });

  const total = useMemo(
    () =>
      state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [state.items]
  );

  const value: CartContextValue = useMemo(
    () => ({
      state,
      total,
      isInCart: (productId: number) =>
        state.items.some((item) => item.product.id === productId),
      addItem,
      removeItem,
      clear,
    }),
    [state, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
