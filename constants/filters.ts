import { PRODUCT_SORT } from "./sort";
import type { Option } from "@/types/common";
import type { ProductSort } from "@/types/product";
import type { OrderStatus } from "./statuses";

export const PRODUCT_SORT_OPTIONS: Option<ProductSort>[] = [
  { label: "Best sellers first", value: PRODUCT_SORT.BESTSELLER },
  { label: "Price: Low to High", value: PRODUCT_SORT.PRICE_ASC },
  { label: "Price: High to Low", value: PRODUCT_SORT.PRICE_DESC },
  { label: "Alphabetical", value: PRODUCT_SORT.ALPHA },
];

export const ORDER_STATUS_FILTER_OPTIONS: Option<OrderStatus | "all">[] = [
  { label: "All statuses", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Processing", value: "processing" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];
