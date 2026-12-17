import { Divider } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { formatPrice } from "@/utils";
import { View } from "react-native";
import { CheckoutPriceInfoProps } from "./CheckoutPriceInfo.types";
import useCheckoutPriceInfoStyles from "./useCheckoutPriceInfoStyles";

const CheckoutPriceInfo = ({
  subtotal,
  shipping,
  tax,
  total,
}: CheckoutPriceInfoProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useCheckoutPriceInfoStyles();

  return (
    <View style={styles.container}>
      <Divider space="none" />
      {/* subtotal */}
      <View style={styles.row}>
        <Typography variant="normalRegular" color={colors.foreground.tertiary}>
          {t("common_subtotal")}
        </Typography>
        <Typography variant="normalBold" color={colors.foreground.primary}>
          {formatPrice(subtotal)}
        </Typography>
      </View>
      {/* shipping */}
      <View style={styles.row}>
        <Typography variant="normalRegular" color={colors.foreground.tertiary}>
          {t("common_shipping")}
        </Typography>
        <Typography variant="normalBold" color={colors.foreground.primary}>
          {formatPrice(shipping)}
        </Typography>
      </View>
      {/* tax */}
      <View style={styles.row}>
        <Typography variant="normalRegular" color={colors.foreground.tertiary}>
          {t("checkout_tax")}
        </Typography>
        <Typography variant="normalBold" color={colors.foreground.primary}>
          {formatPrice(tax)}
        </Typography>
      </View>
      <Divider />
      {/* total */}
      <View style={styles.row}>
        <Typography variant="mediumBold" color={colors.foreground.tertiary}>
          {t("common_total")}
        </Typography>
        <Typography variant="largeBold" color={colors.primary.base}>
          {formatPrice(total)}
        </Typography>
      </View>
    </View>
  );
};

export default CheckoutPriceInfo;
