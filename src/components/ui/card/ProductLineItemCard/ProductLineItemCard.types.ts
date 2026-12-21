import { StyleProp, ViewStyle } from "react-native";

export type ProductLineItemCardProps = {
  image: string;
  title: string;
  color: string;
  quantity: number;
  price: number;
  style?: StyleProp<ViewStyle>;
};
