/* eslint-disable @typescript-eslint/no-unused-vars */
import { useTheme } from "@/hooks";
import { spacing } from "@/constants";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";

const useOrderInfoStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: colors.background.surfaceRaised,
      paddingBottom: spacing.space8.height,
      marginBottom: spacing.space8.height,
    },
    lastRow: {
      paddingBottom: 0,
      marginBottom: 0,
      borderBottomWidth: 0,
      borderBottomColor: colors.background.base,
    },
  });

  return { styles, colors };
};

export default useOrderInfoStyles;
