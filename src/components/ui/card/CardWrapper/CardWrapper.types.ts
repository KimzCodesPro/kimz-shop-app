import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

export type CardWrapperProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};
