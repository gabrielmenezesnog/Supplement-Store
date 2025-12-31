import { ORDERS_PAGE_SIZE } from "@/constants";
import { ORDER_STATUSES, type OrderStatus } from "@/constants/statuses";
import type { Pagination } from "@/types/common";
import type { NewOrderPayload, Order, OrderFilters } from "@/types/order";
import { getJson, patchJson, postJson } from "./api-client";

const ORDERS_PATH = "/orders";

type PaginatedOrders = {
  data: Order[];
  pagination: Pagination;
};

const matchesOrderSearch = (order: Order, term?: string): boolean => {
  if (!term) {
    return true;
  }
  const normalized = term.toLowerCase();
  const matchesId = order.id.toLowerCase().includes(normalized);
  const matchesCustomer = order.customer.name
    .toLowerCase()
    .includes(normalized);
  const matchesProduct = order.items.some((item) =>
    item.name.toLowerCase().includes(normalized)
  );
  return matchesId || matchesCustomer || matchesProduct;
};

const matchesStatus = (order: Order, status?: OrderStatus): boolean => {
  if (!status) {
    return true;
  }
  return order.status === status;
};

const matchesDateRange = (
  order: Order,
  startDate?: string,
  endDate?: string
): boolean => {
  const createdAt = new Date(order.createdAt).getTime();
  const startsAt = startDate ? new Date(startDate).getTime() : undefined;
  const endsAt = endDate ? new Date(endDate).getTime() : undefined;

  if (startsAt && createdAt < startsAt) {
    return false;
  }
  if (endsAt && createdAt > endsAt) {
    return false;
  }
  return true;
};

export async function fetchOrders(
  filters?: OrderFilters
): Promise<PaginatedOrders> {
  const orders = await getJson<Order[]>(ORDERS_PATH);
  const filtered = orders
    .filter((order) => matchesOrderSearch(order, filters?.searchTerm))
    .filter((order) => matchesStatus(order, filters?.status))
    .filter((order) =>
      matchesDateRange(order, filters?.startDate, filters?.endDate)
    );

  const page = filters?.page ?? 1;
  const pageSize = filters?.pageSize ?? ORDERS_PAGE_SIZE;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    data: filtered.slice(start, end),
    pagination: {
      page,
      pageSize,
      total: filtered.length,
    },
  };
}

export async function fetchOrderById(id: string): Promise<Order | undefined> {
  const orders = await getJson<Order[]>(ORDERS_PATH);
  return orders.find((order) => order.id === id);
}

export async function fetchAllOrders(): Promise<Order[]> {
  return getJson<Order[]>(ORDERS_PATH);
}

export async function createOrder(payload: NewOrderPayload): Promise<Order> {
  const now = new Date().toISOString();
  const total = payload.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const order: Order = {
    id: `ORD-${Date.now()}`,
    status: "pending",
    createdAt: now,
    updatedAt: now,
    items: payload.items,
    total,
    customer: payload.customer,
    shippingAddress: payload.shippingAddress,
    note: payload.note ?? "",
  };
  return postJson<Order, Order>(ORDERS_PATH, order);
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<Order> {
  if (!ORDER_STATUSES.includes(status)) {
    throw new Error("Invalid status");
  }
  const updated = {
    status,
    updatedAt: new Date().toISOString(),
  };
  return patchJson<Order, typeof updated>(`${ORDERS_PATH}/${id}`, updated);
}
