import { useTheme } from "@/hooks";
import { VS } from "@/utils";
import { StyleSheet } from "react-native";
import { DIVIDER_SPACE } from "./Divider.constants";
import type { DividerSpace } from "./Divider.types";

const useDividerStyles = (space: DividerSpace) => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    divider: {
      height: VS(1),
      marginVertical: DIVIDER_SPACE[space],
      backgroundColor: colors.border.default,
    },
  });

  return { styles, colors };
};

export default useDividerStyles;
