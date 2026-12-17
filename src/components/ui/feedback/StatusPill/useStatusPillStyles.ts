import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { StatusVariant } from "@/types";
import { StyleSheet } from "react-native";
import { getStatusPillColors } from "./StatusPill.helpers";
import { StatusPillVariant } from "./StatusPill.types";

const useStatusPillStyles = (
  selectedColor: Exclude<StatusVariant, "secondary">,
  variant: StatusPillVariant,
) => {
  const colors = useTheme();

  const { border, background, typography } = getStatusPillColors(
    colors,
    variant,
    selectedColor,
  );

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: background,
      borderWidth: 1,
      borderColor: border,
      paddingHorizontal: spacing.space8.width,
      paddingVertical: spacing.space4.height,
      borderRadius: radius.full,
      gap: spacing.space4.width,
    },
  });

  return { colors, styles, typographyColor: typography };
};

export default useStatusPillStyles;
