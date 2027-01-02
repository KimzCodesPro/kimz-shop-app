import { IconName } from "@/components/icons";
import { StyleProp, ViewStyle } from "react-native";

export type ButtonSize = "sm" | "lg";
export type ButtonVariant =
  | "primary"
  | "danger"
  | "primary-outline"
  | "chip"
  | "link"
  | "link-danger"
  | "ghost";

export type ButtonProps = {
  title: string;
  icon?: IconName;
  onPress: () => void;
  size?: ButtonSize;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: { indicator: boolean; text?: string };
  style?: StyleProp<ViewStyle>;
};
