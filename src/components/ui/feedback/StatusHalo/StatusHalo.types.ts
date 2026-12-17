import { IconName } from "@/components/icons/Icon.types";
import { StatusVariant } from "@/types/theme.types";
import type { StyleProp, ViewStyle } from "react-native";

export type StatusHaloProps = {
  variant?: StatusVariant;
  icon: IconName;
  style?: StyleProp<ViewStyle>;
};
