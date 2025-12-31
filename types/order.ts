import type { OrderStatus } from "@/constants/statuses";

export type OrderItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
};

export type ShippingAddress = {
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type CustomerDetails = {
  name: string;
  email: string;
  phone: string;
};

export type Order = {
  id: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
  total: number;
  customer: CustomerDetails;
  shippingAddress: ShippingAddress;
  note?: string;
};

export type OrderFilters = {
  searchTerm?: string;
  status?: OrderStatus;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
};

export type NewOrderPayload = {
  items: OrderItem[];
  customer: CustomerDetails;
  shippingAddress: ShippingAddress;
  note?: string;
};
