import { StatusVariant } from "@/types";
import { StyleProp, ViewStyle } from "react-native";
import { EMPTY_STATE_ICON } from "./constants";

export type EmptyStateType = keyof typeof EMPTY_STATE_ICON;

export type EmptyStateAction = {
  title: string;
  onPress: () => void;
};

export type EmptyStateProps = {
  type: EmptyStateType;
  title: string;
  description: string;
  variant: StatusVariant;
  action?: EmptyStateAction;
  style?: StyleProp<ViewStyle>;
};
