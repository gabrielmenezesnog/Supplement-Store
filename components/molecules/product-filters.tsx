"use client";

import { Checkbox } from "@/components/atoms/checkbox";
import { Label } from "@/components/atoms/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/atoms/select";
import { Slider } from "@/components/atoms/slider";
import { PRODUCT_SORT_OPTIONS } from "@/constants/filters";
import { DEFAULT_PRICE_RANGE, PRICE_STEP } from "@/constants";
import { formatPrice } from "@/lib/formatters";
import type { Category } from "@/types/category";
import type { ProductSort } from "@/types/product";
import { SearchBar } from "./search-bar";

export type ProductFiltersState = {
  searchTerm: string;
  categoryId?: number;
  priceRange: [number, number];
  sort: ProductSort;
  bestSellerOnly: boolean;
};

type ProductFiltersProps = {
  categories: Category[];
  value: ProductFiltersState;
  onChange: (next: ProductFiltersState) => void;
};

export function ProductFilters({
  categories,
  value,
  onChange,
}: ProductFiltersProps) {
  const handlePriceChange = (range: number[]) => {
    if (range.length < 2) {
      return;
    }
    onChange({
      ...value,
      priceRange: [range[0], range[1]],
    });
  };

  return (
    <div className="grid grid-cols-1 gap-4 rounded-xl border bg-card p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
      <SearchBar
        value={value.searchTerm}
        onChange={(next) => onChange({ ...value, searchTerm: next })}
        placeholder="Search by name or description"
        className="sm:col-span-2 lg:col-span-4"
      />

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select
          value={value.categoryId ? String(value.categoryId) : "all"}
          onValueChange={(next) =>
            onChange({
              ...value,
              categoryId: next === "all" ? undefined : Number(next),
            })
          }
        >
          <SelectTrigger id="category">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={String(category.id)}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="sort">Sort</Label>
        <Select
          value={value.sort}
          onValueChange={(next) =>
            onChange({
              ...value,
              sort: next as ProductSort,
            })
          }
        >
          <SelectTrigger id="sort">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 lg:col-span-2">
        <Label>Price</Label>
        <Slider
          min={DEFAULT_PRICE_RANGE.min}
          max={DEFAULT_PRICE_RANGE.max}
          step={PRICE_STEP}
          value={[value.priceRange[0], value.priceRange[1]]}
          onValueChange={handlePriceChange}
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{formatPrice(value.priceRange[0])}</span>
          <span>{formatPrice(value.priceRange[1])}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-lg border p-3 sm:col-span-2 lg:col-span-4">
        <Checkbox
          id="best-sellers"
          checked={value.bestSellerOnly}
          onCheckedChange={(checked) =>
            onChange({
              ...value,
              bestSellerOnly: Boolean(checked),
            })
          }
        />
        <Label htmlFor="best-sellers" className="text-sm">
          Best sellers only
        </Label>
      </div>
    </div>
  );
}
