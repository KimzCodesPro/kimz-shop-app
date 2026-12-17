import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { StockBadgeProps } from "./StockBadge.types";
import useStockBadgeStyles from "./useStockBadgeStyles";

const StockBadge = ({ stockStatus, style }: StockBadgeProps) => {
  const { t } = useTranslation();
  const { styles, badgeColors } = useStockBadgeStyles(stockStatus);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.dot} />
      <Typography variant="xsmallBold" color={badgeColors.typography}>
        {t(
          stockStatus === "inStock"
            ? "itemDetails_inStock"
            : "itemDetails_outOfStock",
        )}
      </Typography>
    </View>
  );
};

export default StockBadge;
