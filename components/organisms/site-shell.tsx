"use client";

import { useState } from "react";
import { useCart } from "@/contexts/cart-context";
import { CartSidebar } from "./cart-sidebar";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { LoadingOverlay } from "./loading-overlay";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  const { state } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader cartCount={state.items.length} onOpenCart={() => setIsCartOpen(true)} />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-8 lg:px-6">
        {children}
      </main>
      <SiteFooter />
      <CartSidebar open={isCartOpen} onOpenChange={setIsCartOpen} />
      <LoadingOverlay />
    </div>
  );
}
