import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { CheckoutScreen } from "@/components/organisms/checkout-screen";
import type { CartState } from "@/types/cart";
import type { Product } from "@/types/product";
import type { NewOrderPayload, Order } from "@/types/order";

const sampleProduct: Product = {
  id: 1,
  name: "Sample Whey",
  slug: "sample-whey",
  description: "High quality whey protein",
  shortDescription: "Daily protein support",
  price: 120,
  categoryId: 1,
  categoryName: "Proteins",
  image: "https://picsum.photos/200",
  gallery: ["https://picsum.photos/201"],
  tags: ["whey", "protein"],
  isBestSeller: true,
  rating: 4.5,
  inventory: 30,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

let cartState: CartState = { items: [] };
const clearMock = vi.fn();
const createOrderMock = vi.fn<(payload: NewOrderPayload) => Promise<Order>>();
const pushMock = vi.fn();

vi.mock("@/contexts/cart-context", () => ({
  useCart: () => ({
    state: cartState,
    clear: clearMock,
  }),
}));

vi.mock("@/contexts/loading-context", () => ({
  useLoading: () => ({
    isLoading: false,
    withLoading: async <T,>(promise: Promise<T>) => promise,
  }),
}));

vi.mock("@/services/orders", () => ({
  createOrder: (payload: NewOrderPayload) => createOrderMock(payload),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

describe("CheckoutScreen", () => {
  beforeEach(() => {
    cartState = { items: [] };
    clearMock.mockReset();
    createOrderMock.mockReset();
    pushMock.mockReset();
  });

  it("renders empty state when cart is empty", () => {
    render(<CheckoutScreen />);
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  });

  it("shows error when required fields are missing", async () => {
    cartState = {
      items: [
        {
          product: sampleProduct,
          quantity: 1,
        },
      ],
    };

    render(<CheckoutScreen />);
    fireEvent.click(screen.getByText("Confirm order"));
    expect(
      await screen.findByText("Please fill all required fields.")
    ).toBeInTheDocument();
  });

  it("submits order when form is valid", async () => {
    cartState = {
      items: [
        {
          product: sampleProduct,
          quantity: 1,
        },
      ],
    };
    createOrderMock.mockResolvedValue({
      id: "ORD-1",
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      items: [
        {
          productId: sampleProduct.id,
          name: sampleProduct.name,
          price: sampleProduct.price,
          quantity: 1,
        },
      ],
      total: sampleProduct.price,
      customer: {
        name: "User",
        email: "user@test.com",
        phone: "123",
      },
      shippingAddress: {
        line1: "Street 1",
        city: "Curitiba",
        state: "PR",
        postalCode: "80000",
        country: "Brasil",
      },
      note: "",
    });

    render(<CheckoutScreen />);

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "User" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "user@test.com" },
    });
    fireEvent.change(screen.getByLabelText("Phone"), {
      target: { value: "123" },
    });
    fireEvent.change(screen.getByLabelText("Address"), {
      target: { value: "Street 1" },
    });
    fireEvent.change(screen.getByLabelText("City"), {
      target: { value: "Curitiba" },
    });
    fireEvent.change(screen.getByLabelText("State"), {
      target: { value: "PR" },
    });
    fireEvent.change(screen.getByLabelText("Zip code"), {
      target: { value: "80000" },
    });
    fireEvent.change(screen.getByLabelText("Country"), {
      target: { value: "Brasil" },
    });

    fireEvent.click(screen.getByText("Confirm order"));

    await waitFor(() => {
      expect(createOrderMock).toHaveBeenCalled();
      expect(screen.getByText("Order confirmed")).toBeInTheDocument();
      expect(clearMock).toHaveBeenCalled();
    });
  });
});
