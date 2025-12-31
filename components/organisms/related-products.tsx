"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/cart-context";
import type { Product } from "@/types/product";
import { ProductGrid } from "./product-grid";

type RelatedProductsProps = {
  products: Product[];
};

export function RelatedProducts({ products }: RelatedProductsProps) {
  const { addItem, isInCart } = useCart();
  const router = useRouter();

  if (products.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">You may also like</h2>
      <ProductGrid
        products={products}
        isInCart={isInCart}
        onAddToCart={addItem}
        onViewDetails={(slug) => router.push(`/product/${slug}`)}
      />
    </div>
  );
}
