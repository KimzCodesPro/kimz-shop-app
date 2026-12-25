import { OrderProduct, OrderStatus } from "@/features/myOrder/types/order.types";
import { StyleProp, ViewStyle } from "react-native";

export type OrderCardProps = {
  orderNumber: string;
  products: readonly OrderProduct[];
  total: number;
  status: OrderStatus;
  onDetailsPress: () => void;
  onTrackingPress: () => void;
  style?: StyleProp<ViewStyle>;
};
