"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ShoppingBag, Trash } from "lucide-react";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/atoms/sheet";
import { useCart } from "@/contexts/cart-context";
import { formatPrice } from "@/lib/formatters";

type CartSidebarProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CartSidebar({ open, onOpenChange }: CartSidebarProps) {
  const { state, total, removeItem, clear } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    onOpenChange(false);
    router.push("/checkout");
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex h-full w-full flex-col gap-4 sm:max-w-md"
      >
        <SheetHeader>
          <SheetTitle>Cart</SheetTitle>
          <p className="text-sm text-muted-foreground">
            Products are limited to one unit each.
          </p>
        </SheetHeader>
        <div className="flex-1 space-y-3 overflow-y-auto">
          {state.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
              <ShoppingBag className="h-6 w-6" />
              Your cart is empty.
            </div>
          ) : (
            state.items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-start gap-3 rounded-lg border p-3 shadow-soft"
              >
                <div className="relative h-16 w-16 overflow-hidden rounded-md">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{item.product.name}</p>
                    <Badge variant="secondary">Qty: {item.quantity}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {item.product.shortDescription}
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    {formatPrice(item.product.price)}
                  </p>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => removeItem(item.product.id)}
                  aria-label="Remover item"
                >
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
        <SheetFooter className="gap-3">
          <div className="flex w-full items-center justify-between rounded-lg bg-muted px-4 py-3">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="text-lg font-semibold text-foreground">
              {formatPrice(total)}
            </span>
          </div>
          <div className="flex w-full gap-2">
            <Button
              variant="ghost"
              className="w-full"
              onClick={clear}
              disabled={state.items.length === 0}
            >
              Clear
            </Button>
            <Button
              className="w-full"
              onClick={handleCheckout}
              disabled={state.items.length === 0}
            >
              Checkout
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
