"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import { Separator } from "@/components/atoms/separator";
import { Rating } from "@/components/atoms/rating";
import { Tag } from "@/components/atoms/tag";
import { formatPrice } from "@/lib/formatters";
import { useCart } from "@/contexts/cart-context";
import type { Product } from "@/types/product";

type ProductDetailProps = {
  product: Product;
};

export function ProductDetail({ product }: ProductDetailProps) {
  const { addItem, isInCart } = useCart();
  const [activeImage, setActiveImage] = useState(product.image);

  const gallery = useMemo(() => [product.image, ...product.gallery], [product.image, product.gallery]);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border">
          <Image src={activeImage} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
        <div className="flex gap-3 overflow-x-auto">
          {gallery.map((src) => (
            <button
              type="button"
              key={src}
              onClick={() => setActiveImage(src)}
              className="relative h-20 w-24 overflow-hidden rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <Image src={src} alt={product.name} fill className="object-cover" sizes="96px" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {product.isBestSeller ? <Badge className="bg-primary text-primary-foreground">Mais vendido</Badge> : null}
          <Badge variant="secondary">{product.categoryName}</Badge>
        </div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <Rating value={product.rating} />
        <p className="text-lg text-primary">{formatPrice(product.price)}</p>
        <p className="text-base text-muted-foreground">{product.description}</p>

        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <Tag key={tag} label={tag} tone="neutral" />
          ))}
        </div>

        <Separator />

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-primary" />
            Estoque: {product.inventory} unidades
          </div>
          <Button size="lg" className="gap-2" onClick={() => addItem(product)} disabled={isInCart(product.id)}>
            <ShoppingCart className="h-4 w-4" />
            {isInCart(product.id) ? "In cart" : "Add to cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}
