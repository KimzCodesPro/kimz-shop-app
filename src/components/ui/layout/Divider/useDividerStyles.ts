import { useTheme } from "@/hooks";
import { VS } from "@/utils";
import { StyleSheet } from "react-native";
import { DIVIDER_SPACES } from "./Divider.constants";
import type { DividerSpace } from "./Divider.types";

const useDividerStyles = (space: DividerSpace) => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    divider: {
      height: VS(1),
      marginVertical: DIVIDER_SPACES[space],
    },
  });

  return { styles, colors };
};

export default useDividerStyles;
