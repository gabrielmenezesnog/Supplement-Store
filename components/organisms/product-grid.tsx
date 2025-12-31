"use client";

import { ProductCard } from "@/components/molecules/product-card";
import type { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
  isInCart: (productId: number) => boolean;
  onAddToCart: (product: Product) => void;
  onViewDetails: (slug: string) => void;
};

export function ProductGrid({ products, isInCart, onAddToCart, onViewDetails }: ProductGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isInCart={isInCart(product.id)}
          onAddToCart={onAddToCart}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
