import { ProductsScreen } from "@/components/organisms/products-screen";
import { fetchCategories } from "@/services/categories";
import { fetchProducts } from "@/services/products";

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
  return <ProductsScreen products={products} categories={categories} />;
}
