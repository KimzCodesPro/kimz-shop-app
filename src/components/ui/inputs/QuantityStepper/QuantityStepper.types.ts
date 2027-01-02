import { StyleProp, ViewStyle } from "react-native";

export type QuantityStepperSize = "sm" | "md" | "lg";

export type QuantityStepperProps = {
  size?: QuantityStepperSize;
  limit?: number;
  startQuantity: number;
  onQuantityChange: (quantity: number) => void;
  style?: StyleProp<ViewStyle>;
};
