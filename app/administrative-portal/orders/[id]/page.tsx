import { notFound } from "next/navigation";
import { OrderDetailScreen } from "@/components/organisms/order-detail-screen";
import { fetchOrderById } from "@/services/orders";

type OrderDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params;
  const order = await fetchOrderById(id);
  if (!order) {
    notFound();
    return null;
  }
  return <OrderDetailScreen order={order} />;
}
