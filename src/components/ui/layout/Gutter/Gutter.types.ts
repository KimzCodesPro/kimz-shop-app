import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

// Which sides get the gutter. start/end rather than left/right so the padding
// follows the writing direction under RTL.
export type GutterPaddingSides = "both" | "start" | "end" | "none";

export type GutterProps = {
  children: ReactNode;
  paddingSides?: GutterPaddingSides;
  style?: StyleProp<ViewStyle>;
};
