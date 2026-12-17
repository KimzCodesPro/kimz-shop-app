import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useDiscountBadgeStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      alignItems: "center",
      paddingHorizontal: spacing.space12.width,
      paddingVertical: spacing.space8.height,
      borderRadius: radius.full,
      backgroundColor: colors.danger.base,
    },
  });

  return { styles, colors };
};

export default useDiscountBadgeStyles;
