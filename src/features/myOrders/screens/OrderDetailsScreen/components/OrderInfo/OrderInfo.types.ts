import { OrderStatus } from "@/features/myOrder/types/order.types";
import { StyleProp, ViewStyle } from "react-native";

export type OrderInfoData = {
  orderNumber: string;
  placedAt: string;
  status: OrderStatus;
};

export type OrderInfoProps = {
  order: OrderInfoData;
  style?: StyleProp<ViewStyle>;
};
