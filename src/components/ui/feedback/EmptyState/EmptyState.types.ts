import { StatusVariant } from "@/types";
import { StyleProp, ViewStyle } from "react-native";
import { EMPTY_STATE_ICONS } from "./EmptyState.constants";

export type EmptyStateType = keyof typeof EMPTY_STATE_ICONS;

type EmptyStateAction = {
  title: string;
  onPress: () => void;
};

export type EmptyStateProps = {
  type: EmptyStateType;
  title: string;
  description: string;
  variant: StatusVariant;
  actionBtn?: EmptyStateAction;
  style?: StyleProp<ViewStyle>;
};
