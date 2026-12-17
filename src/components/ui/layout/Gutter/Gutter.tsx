import { View } from "react-native";
import { SIDE_PADDING } from "../ScreenLayout/ScreenLayout.constants";
import type { GutterProps } from "./Gutter.types";

// Adds the same left/right padding as ScreenLayout. Use it inside a screen
// with paddingSides="none" for the parts that should still have the gutter,
// while full-width parts (e.g. an image carousel) stay edge to edge.
const Gutter = ({ children, paddingSides = "both", style }: GutterProps) => {
  return <View style={[SIDE_PADDING[paddingSides], style]}>{children}</View>;
};

export default Gutter;
