import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";
import { getStockBadgeColors } from "./StockBadge.helpers";
import { StockStatus } from "./StockBadge.types";

const useStockBadgeStyles = (stockStatus: StockStatus) => {
  const colors = useTheme();
  const badgeColors = getStockBadgeColors(colors, stockStatus);

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.space8.width,
      paddingHorizontal: spacing.space12.width,
      paddingVertical: spacing.space8.height,
      borderRadius: radius.full,
      backgroundColor: badgeColors.background,
    },
    dot: {
      width: HS(6),
      height: VS(6),
      borderRadius: radius.full,
      backgroundColor: badgeColors.dot,
    },
  });

  return { styles, badgeColors };
};

export default useStockBadgeStyles;
