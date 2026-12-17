import { Divider } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { CartPriceInfoProps } from "./CartPriceInfo.types";
import useCartPriceInfoStyles from "./useCartPriceInfoStyles";

const CartPriceInfo = ({ subtotal, shipping, total }: CartPriceInfoProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useCartPriceInfoStyles();

  return (
    <>
      {/* subtotal */}
      <View style={styles.row}>
        <Typography variant="normalBold" color={colors.foreground.secondary}>
          {t("common_subtotal")}
        </Typography>
        <Typography variant="normalBold" color={colors.foreground.primary}>
          $ {subtotal.toFixed(2)}
        </Typography>
      </View>
      {/* shipping */}
      <View style={styles.row}>
        <Typography variant="normalBold" color={colors.foreground.secondary}>
          {t("common_shipping")}
        </Typography>
        <Typography variant="normalBold" color={colors.foreground.primary}>
          $ {shipping.toFixed(2)}
        </Typography>
      </View>
      <Divider space="sm" />
      {/* total */}
      <View style={styles.row}>
        <Typography variant="normalBold" color={colors.foreground.secondary}>
          {t("myCart_totalAmount")}
        </Typography>
        <Typography variant="normalBold" color={colors.foreground.primary}>
          $ {total.toFixed(2)}
        </Typography>
      </View>
    </>
  );
};

export default CartPriceInfo;
