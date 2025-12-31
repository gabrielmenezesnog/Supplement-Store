"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/atoms/button";
import { Separator } from "@/components/atoms/separator";
import {
  ProductFilters,
  type ProductFiltersState,
} from "@/components/molecules/product-filters";
import { ProductGrid } from "@/components/organisms/product-grid";
import { DEFAULT_PRICE_RANGE } from "@/constants";
import { useCart } from "@/contexts/cart-context";
import { filterAndSortProducts } from "@/services/products";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import { PRODUCT_SORT } from "@/constants/sort";

type ProductsScreenProps = {
  products: Product[];
  categories: Category[];
};

const initialFilters: ProductFiltersState = {
  searchTerm: "",
  categoryId: undefined,
  priceRange: [DEFAULT_PRICE_RANGE.min, DEFAULT_PRICE_RANGE.max],
  sort: PRODUCT_SORT.BESTSELLER,
  bestSellerOnly: false,
};

export function ProductsScreen({ products, categories }: ProductsScreenProps) {
  const router = useRouter();
  const { addItem, isInCart } = useCart();
  const [filters, setFilters] = useState<ProductFiltersState>(initialFilters);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        searchTerm: filters.searchTerm,
        categoryId: filters.categoryId,
        minPrice: filters.priceRange[0],
        maxPrice: filters.priceRange[1],
        bestSellerOnly: filters.bestSellerOnly,
        sort: filters.sort,
      }),
    [filters, products]
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-primary">Full catalog</p>
        <h1 className="text-3xl font-bold">All products</h1>
        <p className="text-sm text-muted-foreground">
          Filter by category, price range, best sellers, or search by name and
          description.
        </p>
      </div>

      <ProductFilters
        categories={categories}
        value={filters}
        onChange={setFilters}
      />

      <Separator />

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border p-6 text-center text-muted-foreground">
          <AlertCircle className="h-6 w-6" />
          <p>No products found with the current filters.</p>
          <Button
            variant="secondary"
            onClick={() => setFilters(initialFilters)}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <ProductGrid
          products={filteredProducts}
          isInCart={isInCart}
          onAddToCart={addItem}
          onViewDetails={(slug) => router.push(`/product/${slug}`)}
        />
      )}
    </div>
  );
}
