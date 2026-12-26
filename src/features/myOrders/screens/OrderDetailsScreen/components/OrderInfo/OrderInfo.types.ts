import { OrderStatus } from "@/features/myOrders/types/order.types";

type OrderInfoData = {
  orderNumber: string;
  placedAt: string;
  status: OrderStatus;
};

export type OrderInfoProps = {
  order: OrderInfoData;
};
