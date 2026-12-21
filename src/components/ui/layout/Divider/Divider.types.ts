import { StyleProp, ViewStyle } from "react-native";
import { DIVIDER_SPACE } from "./Divider.constants";

export type DividerSpace = keyof typeof DIVIDER_SPACE;

export type DividerProps = {
  space?: DividerSpace;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
};
