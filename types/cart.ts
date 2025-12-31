import type { Product } from "./product";

export type CartItem = {
  product: Product;
  quantity: number;
};

export type CartState = {
  items: CartItem[];
};

export type CartContextValue = {
  state: CartState;
  total: number;
  isInCart: (productId: number) => boolean;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  clear: () => void;
};
