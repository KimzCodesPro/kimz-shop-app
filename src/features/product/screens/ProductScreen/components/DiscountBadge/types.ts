import { StyleProp, ViewStyle } from "react-native";

export type DiscountBadgeProps = {
  // ready-to-show label, e.g. "-20%"; empty string means no discount
  discountPercentage: string;
  style?: StyleProp<ViewStyle>;
};
