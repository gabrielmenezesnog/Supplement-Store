import { AFTER_FIRST_CHAR_INDEX, FIRST_CHAR_INDEX } from "@/constants";
import type { Option } from "@/types/common";

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export const ORDER_STATUS_OPTIONS: Option<OrderStatus>[] = ORDER_STATUSES.map(
  (status) => ({
    label:
      status.charAt(FIRST_CHAR_INDEX).toUpperCase() +
      status.slice(AFTER_FIRST_CHAR_INDEX),
    value: status,
  })
);
