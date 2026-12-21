import { StyleProp, ViewStyle } from "react-native";
import { DIVIDER_SPACES } from "./Divider.constants";

export type DividerSpace = keyof typeof DIVIDER_SPACES;

export type DividerProps = {
  space?: DividerSpace;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
};
