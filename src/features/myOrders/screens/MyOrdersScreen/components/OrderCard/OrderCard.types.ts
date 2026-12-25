import { OrderProduct, OrderStatus } from "@/features/myOrders/types/order.types";

export type OrderCardProps = {
  orderNumber: string;
  products: readonly OrderProduct[];
  total: number;
  status: OrderStatus;
  onDetailsPress: () => void;
  onTrackingPress: () => void;
};
