import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useOrderInfoStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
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
