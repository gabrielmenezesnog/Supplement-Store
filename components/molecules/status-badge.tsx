import { Badge } from "@/components/atoms/badge";
import type { OrderStatus } from "@/constants/statuses";

type StatusBadgeProps = {
  status: OrderStatus;
};

const statusStyles: Record<OrderStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-accent text-accent-foreground",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-destructive text-destructive-foreground",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge className={statusStyles[status]}>{status}</Badge>;
}
