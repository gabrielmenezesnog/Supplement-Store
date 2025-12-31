"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/atoms/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card";
import { Label } from "@/components/atoms/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/atoms/select";
import { Separator } from "@/components/atoms/separator";
import { StatusBadge } from "@/components/molecules/status-badge";
import { ORDER_STATUS_OPTIONS, type OrderStatus } from "@/constants/statuses";
import { useLoading } from "@/contexts/loading-context";
import { formatDate, formatPrice } from "@/lib/formatters";
import { updateOrderStatus } from "@/services/orders";
import type { Order } from "@/types/order";

type OrderDetailScreenProps = {
  order: Order;
};

export function OrderDetailScreen({ order }: OrderDetailScreenProps) {
  const { withLoading, isLoading } = useLoading();
  const [currentOrder, setCurrentOrder] = useState<Order>(order);
  const router = useRouter();

  const handleStatusChange = async (status: OrderStatus) => {
    const updated = await withLoading(updateOrderStatus(order.id, status));
    setCurrentOrder(updated);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-primary">Order {currentOrder.id}</p>
        <h1 className="text-3xl font-bold">Order details</h1>
        <div className="flex items-center gap-3">
          <StatusBadge status={currentOrder.status} />
          <p className="text-sm text-muted-foreground">Updated on {formatDate(currentOrder.updatedAt)}</p>
        </div>
      </div>

      <div className="grid gap-4 rounded-xl border p-4 shadow-card lg:grid-cols-3">
        <div className="space-y-2">
          <Label>Status</Label>
          <Select
            value={currentOrder.status}
            onValueChange={(value) => handleStatusChange(value as OrderStatus)}
            disabled={isLoading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {ORDER_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>Created on</Label>
          <p className="text-sm text-muted-foreground">{formatDate(currentOrder.createdAt)}</p>
        </div>
        <div className="space-y-1">
          <Label>Updated on</Label>
          <p className="text-sm text-muted-foreground">{formatDate(currentOrder.updatedAt)}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentOrder.items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold">{formatPrice(item.price)}</p>
              </div>
            ))}
            <Separator />
            <div className="flex items-center justify-between text-base font-semibold">
              <p>Total</p>
              <p>{formatPrice(currentOrder.total)}</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">{currentOrder.customer.name}</p>
              <p>{currentOrder.customer.email}</p>
              <p>{currentOrder.customer.phone}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipping</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">{currentOrder.shippingAddress.line1}</p>
              <p>
                {currentOrder.shippingAddress.city} - {currentOrder.shippingAddress.state}
              </p>
              <p>{currentOrder.shippingAddress.postalCode}</p>
              <p>{currentOrder.shippingAddress.country}</p>
              {currentOrder.note ? <p className="text-sm text-foreground">Notes: {currentOrder.note}</p> : null}
            </CardContent>
          </Card>
        </div>
      </div>

      <Button variant="secondary" onClick={() => router.back()}>
        Back
      </Button>
    </div>
  );
}
