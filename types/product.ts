import { PRODUCT_SORT } from "@/constants/sort";

export type ProductSort = (typeof PRODUCT_SORT)[keyof typeof PRODUCT_SORT];

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  categoryId: number;
  categoryName: string;
  image: string;
  gallery: string[];
  tags: string[];
  isBestSeller: boolean;
  rating: number;
  inventory: number;
  createdAt: string;
  updatedAt: string;
};

export type ProductFilters = {
  searchTerm?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  bestSellerOnly?: boolean;
  sort?: ProductSort;
};
