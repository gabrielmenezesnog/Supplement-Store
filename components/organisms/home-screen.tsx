"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/atoms/button";
import { ProductCarousel } from "@/components/organisms/product-carousel";
import { FaqList } from "@/components/organisms/faq-list";
import { useCart } from "@/contexts/cart-context";
import { useRouter } from "next/navigation";
import type { Faq } from "@/types/faq";
import type { Product } from "@/types/product";

type HomeScreenProps = {
  bestSellers: Product[];
  faqs: Faq[];
};

export function HomeScreen({ bestSellers, faqs }: HomeScreenProps) {
  const { addItem, isInCart } = useCart();
  const router = useRouter();

  return (
    <div className="flex flex-col gap-10">
      <section className="grid gap-6 rounded-2xl bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20 p-5 shadow-card sm:p-6 md:grid-cols-2 lg:p-8">
        <div className="flex flex-col justify-center gap-4 text-center md:text-left">
          <p className="text-sm font-medium text-primary">New collection</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            Performance and wellness in a single experience
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Explore best sellers in proteins, creatine, vitamins, and
            ready-to-go stacks for consistent results.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button onClick={() => router.push("/products")} className="gap-2">
              View products
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push("/administrative-portal")}
            >
              Provider portal
            </Button>
          </div>
        </div>
        <div className="flex w-full items-center justify-center">
          <ProductCarousel
            products={bestSellers}
            isInCart={isInCart}
            onAddToCart={addItem}
            onViewDetails={(slug) => router.push(`/product/${slug}`)}
          />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            Frequently asked questions
          </p>
          <h2 className="text-2xl font-bold">Everything you need to know</h2>
          <p className="text-sm text-muted-foreground">
            Fast delivery, audited formulas, and dedicated support for every
            order.
          </p>
        </div>
        <FaqList items={faqs} />
      </section>
    </div>
  );
}
