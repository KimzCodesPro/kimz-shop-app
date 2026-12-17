import { CardWrapper } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { OrderSummaryProps } from "./OrderSummary.types";
import useOrderSummaryStyles from "./useOrderSummaryStyles";

const OrderSummary = ({ summary, style }: OrderSummaryProps) => {
  const { styles, colors } = useOrderSummaryStyles();
  const { t } = useTranslation();

  return (
    <CardWrapper style={style}>
      <View style={styles.info}>
        <Typography variant="smallRegular" color={colors.foreground.tertiary}>
          {t("common_subtotal")}
        </Typography>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          $ {summary.subtotal.toFixed(2)}
        </Typography>
      </View>
      <View style={styles.info}>
        <Typography variant="smallRegular" color={colors.foreground.tertiary}>
          {t("common_shipping")}
        </Typography>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          $ {summary.shipping.toFixed(2)}
        </Typography>
      </View>
      <View style={styles.sum}>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {t("common_total")}
        </Typography>
        <Typography variant="largeBold" color={colors.primary.base}>
          $ {summary.total.toFixed(2)}
        </Typography>
      </View>
    </CardWrapper>
  );
};

export default OrderSummary;
