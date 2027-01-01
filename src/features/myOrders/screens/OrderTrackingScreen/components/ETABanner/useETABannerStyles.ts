import { useTheme } from "@/hooks";
import { radius, spacing } from "@/constants";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";

const useETABannerStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.space12.width,
      marginBottom: spacing.space24.height,
      paddingVertical: spacing.space16.height,
      paddingHorizontal: spacing.space16.width,
      backgroundColor: colors.primary.tint,
      borderColor: colors.primary.base,
    },
    iconContainer: {
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background.base,
      width: HS(40),
      height: VS(40),
      borderRadius: radius.full,
    },
    info: {
      gap: spacing.space4.height,
    },
  });

  return { styles, colors };
};

export default useETABannerStyles;
