import { IconName } from "@/components/icons";
import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

export type FieldStatus = "default" | "error" | "focused" | "filled";

export type FieldWrapperProps = {
  label?: string;
  fieldIconName: IconName;
  children: ReactNode;
  errorMessage?: string;
  currentStatus: FieldStatus;
  style?: StyleProp<ViewStyle>;
};

export type FieldProps = {
  label?: string;
  placeholder: string;
  errorMessage?: string;
  value: string;
  style?: StyleProp<ViewStyle>;
};

export type FieldErrorMessageProps = {
  errorMessage?: string;
};

export type FieldLabelProps = {
  label?: string;
};
