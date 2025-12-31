"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";
import { Label } from "@/components/atoms/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/atoms/select";
import { Separator } from "@/components/atoms/separator";
import { StatusBadge } from "@/components/molecules/status-badge";
import { ORDER_STATUS_FILTER_OPTIONS } from "@/constants/filters";
import { ORDERS_PAGE_SIZE } from "@/constants";
import { formatDate, formatPrice } from "@/lib/formatters";
import type { Order } from "@/types/order";
import { SearchBar } from "../molecules/search-bar";

type OrdersScreenProps = {
  orders: Order[];
};

type OrderFiltersState = {
  searchTerm: string;
  status: string;
  startDate: string;
  endDate: string;
};

const initialFilters: OrderFiltersState = {
  searchTerm: "",
  status: "all",
  startDate: "",
  endDate: "",
};

export function OrdersScreen({ orders }: OrdersScreenProps) {
  const [filters, setFilters] = useState<OrderFiltersState>(initialFilters);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return orders
      .filter((order) => {
        if (!filters.searchTerm) {
          return true;
        }
        const term = filters.searchTerm.toLowerCase();
        return (
          order.id.toLowerCase().includes(term) ||
          order.customer.name.toLowerCase().includes(term) ||
          order.items.some((item) => item.name.toLowerCase().includes(term))
        );
      })
      .filter((order) =>
        filters.status === "all" ? true : order.status === filters.status
      )
      .filter((order) => {
        const createdAt = new Date(order.createdAt).getTime();
        const start = filters.startDate
          ? new Date(filters.startDate).getTime()
          : undefined;
        const end = filters.endDate
          ? new Date(filters.endDate).getTime()
          : undefined;
        if (start && createdAt < start) {
          return false;
        }
        if (end && createdAt > end) {
          return false;
        }
        return true;
      });
  }, [filters, orders]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ORDERS_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * ORDERS_PAGE_SIZE;
  const pageData = filtered.slice(start, start + ORDERS_PAGE_SIZE);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-primary">Provider portal</p>
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="text-sm text-muted-foreground">
          Search by ID, customer, or product. Filter by status or date range.
        </p>
      </div>

      <div className="grid gap-4 rounded-xl border p-4 shadow-card lg:grid-cols-4">
        <SearchBar
          value={filters.searchTerm}
          onChange={(value) =>
            setFilters((previous) => ({ ...previous, searchTerm: value }))
          }
          placeholder="Search order or product"
          className="lg:col-span-2"
        />
        <div className="space-y-2">
          <Label>Status</Label>
          <Select
            value={filters.status}
            onValueChange={(value) =>
              setFilters((previous) => ({ ...previous, status: value }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {ORDER_STATUS_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label htmlFor="startDate">Start date</Label>
            <Input
              id="startDate"
              type="date"
              value={filters.startDate}
              onChange={(event) =>
                setFilters((previous) => ({
                  ...previous,
                  startDate: event.target.value,
                }))
              }
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="endDate">End date</Label>
            <Input
              id="endDate"
              type="date"
              value={filters.endDate}
              onChange={(event) =>
                setFilters((previous) => ({
                  ...previous,
                  endDate: event.target.value,
                }))
              }
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border shadow-card">
        <table className="min-w-full divide-y divide-border text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Order</th>
              <th className="px-4 py-3 text-left font-semibold">Customer</th>
              <th className="px-4 py-3 text-left font-semibold">Items</th>
              <th className="px-4 py-3 text-left font-semibold">Total</th>
              <th className="px-4 py-3 text-left font-semibold">Status</th>
              <th className="px-4 py-3 text-left font-semibold">Created on</th>
              <th className="px-4 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pageData.map((order) => (
              <tr key={order.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-semibold">{order.id}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium">{order.customer.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {order.customer.email}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {order.items.length}
                </td>
                <td className="px-4 py-3 font-semibold">
                  {formatPrice(order.total)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <Button variant="secondary" asChild>
                    <Link href={`/administrative-portal/orders/${order.id}`}>
                      View details
                    </Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between rounded-lg border px-4 py-3">
        <p className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => setPage((previous) => Math.max(1, previous - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              setPage((previous) => Math.min(totalPages, previous + 1))
            }
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>

      <Separator />
    </div>
  );
}
