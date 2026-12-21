import { View } from "react-native";
import type { DividerProps } from "./Divider.types";
import useDividerStyles from "./useDividerStyles";

const Divider = ({ space = "none", backgroundColor, style }: DividerProps) => {
  const { styles, colors } = useDividerStyles(space);

  return (
    <View
      style={[
        styles.divider,
        { backgroundColor: backgroundColor ?? colors.border.default },
        style,
      ]}
    />
  );
};

export default Divider;
