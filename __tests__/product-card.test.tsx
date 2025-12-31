import { render, screen, fireEvent } from "@testing-library/react";
import { ProductCard } from "@/components/molecules/product-card";
import type { Product } from "@/types/product";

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

describe("ProductCard", () => {
  it("renders product info", () => {
    render(
      <ProductCard
        product={sampleProduct}
        isInCart={false}
        onAddToCart={() => {}}
        onViewDetails={() => {}}
      />
    );

    expect(screen.getByText("Sample Whey")).toBeInTheDocument();
    expect(screen.getByText("Proteins")).toBeInTheDocument();
    expect(screen.getByText("Daily protein support")).toBeInTheDocument();
  });

  it("calls add to cart", () => {
    const addToCart = vi.fn();

    render(
      <ProductCard
        product={sampleProduct}
        isInCart={false}
        onAddToCart={addToCart}
        onViewDetails={() => {}}
      />
    );

    fireEvent.click(screen.getByText("Add"));
    expect(addToCart).toHaveBeenCalledWith(sampleProduct);
  });

  it("disables add when already in cart", () => {
    const addToCart = vi.fn();

    render(
      <ProductCard
        product={sampleProduct}
        isInCart
        onAddToCart={addToCart}
        onViewDetails={() => {}}
      />
    );

    expect(screen.getByText("In cart")).toBeDisabled();
  });
});
