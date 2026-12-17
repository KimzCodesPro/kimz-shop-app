import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";
import { IMAGE_HEIGHT } from "./ProductCard.constants";
import { ProductCardImageHeight } from "./ProductCard.types";

const useProductCardStyles = (imageHeight: ProductCardImageHeight) => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      gap: spacing.space8.height,
    },
    header: {
      height: IMAGE_HEIGHT[imageHeight],
      borderRadius: radius.lg,
      overflow: "hidden",
    },
    headerProductImage: {
      height: "100%",
      width: "100%",
    },
    headerFavoriteButton: {
      position: "absolute",
      top: spacing.space8.height,
      end: spacing.space8.width,
      backgroundColor: colors.background.base,
      height: VS(32),
      width: HS(32),
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    headerDiscountBadge: {
      position: "absolute",
      top: spacing.space8.height,
      start: spacing.space8.width,
      paddingVertical: spacing.space4.height,
      paddingHorizontal: spacing.space8.width,
      backgroundColor: colors.danger.base,
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    info: {
      alignItems: "flex-start",
    },
    priceContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.space8.width,
    },
  });

  return { styles, colors };
};

export default useProductCardStyles;
