import { BEST_SELLER_LIMIT } from "@/constants";
import { HomeScreen } from "@/components/organisms/home-screen";
import { fetchBestSellers } from "@/services/products";
import { fetchFaqs } from "@/services/faqs";

export default async function HomePage() {
  const [bestSellers, faqs] = await Promise.all([
    fetchBestSellers(BEST_SELLER_LIMIT),
    fetchFaqs(),
  ]);

  return <HomeScreen bestSellers={bestSellers} faqs={faqs} />;
}
