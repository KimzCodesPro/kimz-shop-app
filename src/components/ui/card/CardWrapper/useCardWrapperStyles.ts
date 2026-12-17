import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useCardWrapperStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      borderRadius: radius.lg,
      paddingVertical: spacing.space12.height,
      paddingHorizontal: spacing.space12.width,
      borderWidth: 1,
      borderColor: colors.border.default,
      backgroundColor: colors.background.base,
    },
  });

  return { styles, colors };
};

export default useCardWrapperStyles;
