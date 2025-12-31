"use client";

import Image from "next/image";
import { ShoppingCart, Sparkles } from "lucide-react";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/atoms/card";
import { Rating } from "@/components/atoms/rating";
import { Tag } from "@/components/atoms/tag";
import { formatPrice } from "@/lib/formatters";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  isInCart: boolean;
  onAddToCart: (product: Product) => void;
  onViewDetails: (slug: string) => void;
};

export function ProductCard({
  product,
  isInCart,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden border shadow-card transition hover:-translate-y-1 hover:shadow-lg">
      <CardHeader className="relative space-y-2 p-0">
        <div className="relative h-48 w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="absolute left-3 top-3 flex gap-2">
          {product.isBestSeller ? (
            <Badge className="gap-1 bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
              Best seller
            </Badge>
          ) : null}
          <Badge variant="secondary">{product.categoryName}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-foreground">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.shortDescription}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <Tag key={tag} label={tag} tone="neutral" />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="text-xl font-semibold text-primary">
            {formatPrice(product.price)}
          </div>
          <Rating value={product.rating} />
        </div>
      </CardContent>
      <CardFooter className="flex items-center gap-3 p-4">
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => onViewDetails(product.slug)}
        >
          View details
        </Button>
        <Button
          className="w-full"
          disabled={isInCart}
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {isInCart ? "In cart" : "Add"}
        </Button>
      </CardFooter>
    </Card>
  );
}
