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
  });

  return { styles, colors };
};

export default useOrderInfoStyles;
