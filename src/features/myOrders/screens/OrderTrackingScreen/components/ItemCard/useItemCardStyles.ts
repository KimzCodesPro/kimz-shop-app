import { useTheme } from "@/hooks";
import { radius, spacing } from "@/constants";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";

const useItemCardStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.background.surface,
      borderWidth: 0,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.space12.width,
      marginBottom: spacing.space16.height,
    },
    image: {
      width: HS(64),
      height: VS(64),
      borderRadius: radius.md,
    },
    info: {
      gap: spacing.space4.height,
    },
  });

  return { styles, colors };
};

export default useItemCardStyles;
