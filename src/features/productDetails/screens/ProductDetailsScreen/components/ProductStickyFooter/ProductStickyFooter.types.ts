import { StyleProp, ViewStyle } from "react-native";

export type ProductStickyFooterProps = {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  unitPrice: number;
  totalPrice: number;
  // pre-discount total, shown crossed out; omit when there is no discount
  originalTotalPrice?: number;
  onAddToCart: () => void;
  style?: StyleProp<ViewStyle>;
};
