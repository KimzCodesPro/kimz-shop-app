import { opacity, radius } from "@/constants";
import { useTheme } from "@/hooks";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";
import { getIconButtonColors } from "./IconButton.helpers";
import { IconButtonVariant } from "./IconButton.types";

const useIconButtonStyles = (
  variant: IconButtonVariant,
  disabled?: boolean,
) => {
  const colors = useTheme();

  const currentVariantColor = getIconButtonColors(colors, variant);

  const styles = StyleSheet.create({
    button: {
      width: HS(49),
      height: VS(49),
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.sm,
      borderWidth: 1.5,
      borderColor: currentVariantColor.border,
      backgroundColor: currentVariantColor.background,
      opacity: disabled ? opacity.disabled : opacity.full,
    },
  });

  return { styles, iconColor: currentVariantColor.icon };
};

export default useIconButtonStyles;
