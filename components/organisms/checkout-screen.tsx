"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";
import { Label } from "@/components/atoms/label";
import { Separator } from "@/components/atoms/separator";
import { Textarea } from "@/components/atoms/textarea";
import { Loader } from "@/components/atoms/loader";
import { useCart } from "@/contexts/cart-context";
import { useLoading } from "@/contexts/loading-context";
import { formatPrice } from "@/lib/formatters";
import { createOrder } from "@/services/orders";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT_RATE } from "@/constants";
import type { CheckoutFormValues } from "@/types/checkout";

const initialForm: CheckoutFormValues = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  city: "",
  state: "",
  postalCode: "",
  country: "Brasil",
  note: "",
};

export function CheckoutScreen() {
  const { state, clear } = useCart();
  const { withLoading, isLoading } = useLoading();
  const router = useRouter();
  const [form, setForm] = useState<CheckoutFormValues>(initialForm);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");

  const subtotal = useMemo(
    () => state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [state.items],
  );
  const shipping = subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE;
  const total = subtotal + shipping;

  const updateField = (key: keyof CheckoutFormValues, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (state.items.length === 0) {
      setError("Add products before placing the order.");
      return;
    }
    const requiredFields: (keyof CheckoutFormValues)[] = [
      "name",
      "email",
      "phone",
      "line1",
      "city",
      "state",
      "postalCode",
      "country",
    ];
    const missing = requiredFields.some((field) => !form[field]);
    if (missing) {
      setError("Please fill all required fields.");
      return;
    }

    setError("");
    const items = state.items.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
    }));

    const payload = {
      items,
      customer: {
        name: form.name,
        email: form.email,
        phone: form.phone,
      },
      shippingAddress: {
        line1: form.line1,
        city: form.city,
        state: form.state,
        postalCode: form.postalCode,
        country: form.country,
      },
      note: form.note,
    };

    const order = await withLoading(createOrder(payload));
    setOrderId(order.id);
    clear();
  };

  if (orderId) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border p-8 text-center shadow-card">
        <CheckCircle className="h-10 w-10 text-primary" />
        <h1 className="text-2xl font-bold">Order confirmed</h1>
        <p className="text-sm text-muted-foreground">
          Order number: <span className="font-semibold">{orderId}</span>
        </p>
        <div className="flex gap-3">
          <Button onClick={() => router.push("/products")}>Keep shopping</Button>
          <Button variant="secondary" onClick={() => router.push("/administrative-portal")}>
            View in portal
          </Button>
        </div>
      </div>
    );
  }

  if (state.items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border p-6 text-center text-muted-foreground">
        <AlertCircle className="h-6 w-6" />
        <p>Your cart is empty.</p>
        <Button onClick={() => router.push("/products")}>Explore products</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold">Checkout</h1>
          <p className="text-sm text-muted-foreground">Provide shipping details and review your order.</p>
        </div>
        <div className="grid gap-4 rounded-xl border p-4 shadow-card">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} />
            </div>
          </div>
          <Separator />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <Label htmlFor="line1">Address</Label>
              <Input id="line1" value={form.line1} onChange={(event) => updateField("line1", event.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="city">City</Label>
              <Input id="city" value={form.city} onChange={(event) => updateField("city", event.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="state">State</Label>
              <Input id="state" value={form.state} onChange={(event) => updateField("state", event.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="postalCode">Zip code</Label>
              <Input
                id="postalCode"
                value={form.postalCode}
                onChange={(event) => updateField("postalCode", event.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="country">Country</Label>
              <Input id="country" value={form.country} onChange={(event) => updateField("country", event.target.value)} />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label htmlFor="note">Notes</Label>
              <Textarea
                id="note"
                value={form.note}
                onChange={(event) => updateField("note", event.target.value)}
                placeholder="Additional delivery information"
              />
            </div>
          </div>
        </div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" disabled={isLoading} className="w-full gap-2 sm:w-auto">
          {isLoading ? <Loader size="sm" /> : null}
          Confirm order
        </Button>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border p-4 shadow-card">
          <h2 className="text-lg font-semibold">Summary</h2>
          <div className="mt-4 space-y-3">
            {state.items.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between text-sm">
                <div className="space-y-1">
                  <p className="font-semibold">{item.product.name}</p>
                  <p className="text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-foreground">{formatPrice(item.product.price)}</p>
              </div>
            ))}
          </div>
          <Separator className="my-3" />
          <div className="flex items-center justify-between text-sm">
            <p>Subtotal</p>
            <p className="font-semibold">{formatPrice(subtotal)}</p>
          </div>
          <div className="flex items-center justify-between text-sm">
            <p>Shipping</p>
            <p className="font-semibold">{shipping === 0 ? "Free" : formatPrice(shipping)}</p>
          </div>
          <Separator className="my-3" />
          <div className="flex items-center justify-between text-base font-semibold">
            <p>Total</p>
            <p>{formatPrice(total)}</p>
          </div>
        </div>
      </div>
    </form>
  );
}
