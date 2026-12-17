import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useEmptyStateStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    textContainer: {
      marginVertical: spacing.space24.height,
      gap: spacing.space12.height,
    },
  });

  return { styles, colors };
};

export default useEmptyStateStyles;
