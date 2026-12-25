import { Button, QuantityStepper } from "@/components/ui/inputs";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { formatPrice } from "@/utils";
import { View } from "react-native";
import { ProductStickyFooterProps } from "./ProductStickyFooter.types";
import useProductStickyFooterStyles from "./useProductStickyFooterStyles";

const ProductStickyFooter = ({
  quantity,
  onQuantityChange,
  unitPrice,
  totalPrice,
  originalTotalPrice,
  onAddToCart,
  style,
}: ProductStickyFooterProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useProductStickyFooterStyles();

  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        {/* "Choose amount :" + quantity stepper */}
        <View style={styles.amountRow}>
          <Typography variant="normalBold" color={colors.foreground.primary}>
            {t("itemDetails_chooseAmount")}
          </Typography>
          <QuantityStepper
            startQuantity={quantity}
            onQuantityChange={onQuantityChange}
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

export default ProductStickyFooter;
