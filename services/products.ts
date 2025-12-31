import productsData from "@/data/db.json";
import { BEST_SELLER_LIMIT, DEFAULT_PRICE_RANGE } from "@/constants";
import { PRODUCT_SORT } from "@/constants/sort";
import { getJson } from "./api-client";
import type { Product, ProductFilters, ProductSort } from "@/types/product";

const PRODUCTS_PATH = "/products";

const getProductsFromDisk = (): Product[] => productsData.products as Product[];

const sortProducts = (items: Product[], sort?: ProductSort): Product[] => {
  if (!sort) {
    return items;
  }

  if (sort === PRODUCT_SORT.PRICE_ASC) {
    return [...items].sort((a, b) => a.price - b.price);
  }

  if (sort === PRODUCT_SORT.PRICE_DESC) {
    return [...items].sort((a, b) => b.price - a.price);
  }

  if (sort === PRODUCT_SORT.ALPHA) {
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  }

  return [...items].sort(
    (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller)
  );
};

const matchesSearch = (product: Product, term?: string): boolean => {
  if (!term) {
    return true;
  }

  const normalized = term.toLowerCase();
  return (
    product.name.toLowerCase().includes(normalized) ||
    product.description.toLowerCase().includes(normalized) ||
    product.shortDescription.toLowerCase().includes(normalized)
  );
};

const matchesCategory = (product: Product, categoryId?: number): boolean => {
  if (!categoryId) {
    return true;
  }
  return product.categoryId === categoryId;
};

const matchesPrice = (
  product: Product,
  minPrice?: number,
  maxPrice?: number
): boolean => {
  const min = minPrice ?? DEFAULT_PRICE_RANGE.min;
  const max = maxPrice ?? DEFAULT_PRICE_RANGE.max;
  return product.price >= min && product.price <= max;
};

const matchesBestSeller = (
  product: Product,
  bestSellerOnly?: boolean
): boolean => {
  if (!bestSellerOnly) {
    return true;
  }
  return product.isBestSeller;
};

const applyFilters = (
  products: Product[],
  filters?: ProductFilters
): Product[] => {
  if (!filters) {
    return products;
  }

  return products
    .filter((product) => matchesSearch(product, filters.searchTerm))
    .filter((product) => matchesCategory(product, filters.categoryId))
    .filter((product) =>
      matchesPrice(product, filters.minPrice, filters.maxPrice)
    )
    .filter((product) => matchesBestSeller(product, filters.bestSellerOnly));
};

export async function fetchProducts(
  filters?: ProductFilters
): Promise<Product[]> {
  const products =
    (await getJson<Product[]>(PRODUCTS_PATH).catch(() =>
      getProductsFromDisk()
    )) ?? [];
  const filtered = applyFilters(products, filters);
  return sortProducts(filtered, filters?.sort);
}

export const filterAndSortProducts = (
  products: Product[],
  filters?: ProductFilters
): Product[] => {
  const filtered = applyFilters(products, filters);
  return sortProducts(filtered, filters?.sort);
};

export async function fetchProductBySlug(
  slug: string
): Promise<Product | undefined> {
  const products =
    (await getJson<Product[]>(PRODUCTS_PATH).catch(() =>
      getProductsFromDisk()
    )) ?? [];
  return products.find((product) => product.slug === slug);
}

export async function fetchBestSellers(
  limit = BEST_SELLER_LIMIT
): Promise<Product[]> {
  const products =
    (await getJson<Product[]>(PRODUCTS_PATH).catch(() =>
      getProductsFromDisk()
    )) ?? [];
  const bestSellers = products.filter((product) => product.isBestSeller);
  return bestSellers.slice(0, limit);
}
