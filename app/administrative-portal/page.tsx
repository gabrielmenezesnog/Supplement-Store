import { OrdersScreen } from "@/components/organisms/orders-screen";
import { fetchAllOrders } from "@/services/orders";

export default async function AdministrativePortalPage() {
  const orders = await fetchAllOrders();
  return <OrdersScreen orders={orders} />;
}
