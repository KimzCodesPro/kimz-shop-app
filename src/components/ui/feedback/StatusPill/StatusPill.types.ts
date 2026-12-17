import { IconName } from "@/components/icons";
import { StatusVariant } from "@/types";
import { StyleProp, ViewStyle } from "react-native";

export type StatusPillVariant = "filled" | "outlined";

export type StatusPillProps = {
  icon?: IconName;
  variant?: StatusPillVariant;
  label: string;
  color: Exclude<StatusVariant, "secondary">;
  style?: StyleProp<ViewStyle>;
};
