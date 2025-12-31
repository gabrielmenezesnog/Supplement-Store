import { notFound } from "next/navigation";
import { RelatedProducts } from "@/components/organisms/related-products";
import { ProductDetail } from "@/components/organisms/product-detail";
import { fetchBestSellers, fetchProductBySlug } from "@/services/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) {
    notFound();
    return null;
  }
  const bestSellers = await fetchBestSellers(4);
  const related = bestSellers
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="space-y-10">
      <ProductDetail product={product} />
      <RelatedProducts products={related} />
    </div>
  );
}
