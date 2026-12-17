import { Button, QuantityStepper } from "@/components/ui/inputs";
import { Divider } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { formatPrice } from "@/utils";
import { View } from "react-native";
import { StickyFooterProps } from "./StickyFooter.types";
import useStickyFooterStyles from "./useStickyFooterStyles";

const StickyFooter = ({
  quantity,
  onQuantityChange,
  unitPrice,
  totalPrice,
  originalTotalPrice,
  onAddToCart,
  style,
}: StickyFooterProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useStickyFooterStyles();

  return (
    <View style={[styles.container, style]}>
      <Divider />
      <View style={styles.content}>
        {/* "Choose amount :" + quantity stepper */}
        <View style={styles.amountRow}>
          <Typography variant="normalBold" color={colors.foreground.primary}>
            {t("itemDetails_chooseAmount")}
          </Typography>
          <QuantityStepper
            startQuantity={quantity}
            currentQuantity={onQuantityChange}
          />
        </View>
        {/* total + add to cart */}
        <View style={styles.checkoutRow}>
          <View style={styles.total}>
            {/* "Total ($149.00 × 3)" */}
            <Typography
              variant="smallRegular"
              color={colors.foreground.tertiary}
            >
              {`${t("itemDetails_total")} (${formatPrice(unitPrice)} × ${quantity})`}
            </Typography>
            {/* "$149.00" + crossed-out "$186.25" when discounted */}
            <View style={styles.totalPriceRow}>
              <Typography variant="largeBold" color={colors.foreground.primary}>
                {formatPrice(totalPrice)}
              </Typography>
              {!!originalTotalPrice && (
                <Typography
                  variant="smallRegular"
                  textDecorationLine="line-through"
                  color={colors.foreground.tertiary}
                >
                  {formatPrice(originalTotalPrice)}
                </Typography>
              )}
            </View>
          </View>
          <Button
            title={t("itemDetails_addToCartButton")}
            icon="shopping-cart"
            onPress={onAddToCart}
            style={styles.addToCartButton}
          />
        </View>
      </View>
    </View>
  );
};

export default StickyFooter;
