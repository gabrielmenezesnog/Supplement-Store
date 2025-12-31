"use client";

import { CartProvider } from "@/contexts/cart-context";
import { LoadingProvider } from "@/contexts/loading-context";

type AppProvidersProps = {
  children: React.ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <LoadingProvider>
      <CartProvider>{children}</CartProvider>
    </LoadingProvider>
  );
}
