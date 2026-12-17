import { spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { VS } from "@/utils";
import { StyleSheet } from "react-native";

const useSwitchGroupStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      alignSelf: "stretch",
      gap: spacing.space16.height,
    },
    switchItem: {
      alignSelf: "stretch",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: spacing.space12.height,
      height: VS(30),
    },
  });

  return { styles, colors };
};

export default useSwitchGroupStyles;
