import { View } from "react-native";
import type { DividerProps } from "./Divider.types";
import useDividerStyles from "./useDividerStyles";

const Divider = ({ space = "none" }: DividerProps) => {
  const { styles } = useDividerStyles(space);

  return <View style={styles.divider} />;
};

export default Divider;
