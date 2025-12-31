"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/atoms/button";
import { CAROUSEL_INTERVAL_MS } from "@/constants";
import type { Product } from "@/types/product";
import { ProductCard } from "../molecules/product-card";

type ProductCarouselProps = {
  products: Product[];
  isInCart: (productId: number) => boolean;
  onAddToCart: (product: Product) => void;
  onViewDetails: (slug: string) => void;
};

export function ProductCarousel({
  products,
  isInCart,
  onAddToCart,
  onViewDetails,
}: ProductCarouselProps) {
  const slides = useMemo(() => products.slice(0, 8), [products]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length === 0) {
      return;
    }
    const id = setInterval(() => {
      setActiveIndex((previous) => (previous + 1) % slides.length);
    }, CAROUSEL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [slides.length]);

  if (slides.length === 0) {
    return null;
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card p-4 shadow-card">
      <div
        className="flex transition-transform duration-500 ease-default"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((product) => (
          <div key={product.id} className="min-w-full">
            <ProductCard
              product={product}
              isInCart={isInCart(product.id)}
              onAddToCart={onAddToCart}
              onViewDetails={onViewDetails}
            />
          </div>
        ))}
      </div>

      <div className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setActiveIndex((previous) => (previous - 1 + slides.length) % slides.length)}
          aria-label="Previous"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setActiveIndex((previous) => (previous + 1) % slides.length)}
          aria-label="Next"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((product, index) => (
          <button
            type="button"
            key={product.id}
            onClick={() => setActiveIndex(index)}
            className={`h-2 w-2 rounded-full transition-colors ${
              index === activeIndex ? "bg-primary" : "bg-muted"
            }`}
            aria-label={`Select ${product.name}`}
          />
        ))}
      </div>
    </div>
  );
}
