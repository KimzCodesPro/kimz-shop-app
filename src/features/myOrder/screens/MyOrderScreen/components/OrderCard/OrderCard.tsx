import { CardWrapper } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/feedback";
import { Button } from "@/components/ui/inputs";
import { Divider } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { ORDER_STATUS_CONFIG } from "@/features/myOrder/constants/order.constants";
import { useTranslation } from "@/hooks";
import { formatPrice } from "@/utils";
import { Image } from "expo-image";
import { View } from "react-native";
import { OrderCardProps } from "./OrderCard.types";
import useOrderCardStyles from "./useOrderCardStyles";

const OrderCard = ({
  orderNumber,
  products,
  total,
  status,
  onDetailsPress,
  onTrackingPress,
  style,
}: OrderCardProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useOrderCardStyles();

  const extraProductsCount = products.length - 1;

  return (
    <CardWrapper style={[styles.container, style]}>
      <View style={styles.header}>
        <View>
          <Typography
            textTransform="capitalize"
            variant="xsmallRegular"
            color={colors.foreground.tertiary}
          >
            {t("orders_detailsOrderNumber")}
          </Typography>
          <Typography
            textTransform="uppercase"
            variant="smallBold"
            color={colors.foreground.primary}
          >
            {orderNumber}
          </Typography>
        </View>
        <StatusPill
          variant="outlined"
          label={t(ORDER_STATUS_CONFIG[status].label)}
          color={ORDER_STATUS_CONFIG[status].color}
        />
      </View>
      <Divider />
      <View style={styles.productsInfo}>
        <View style={styles.productInfoTitle}>
          <Typography
            variant="smallBold"
            numberOfLines={1}
            color={colors.foreground.primary}
          >
            {products[0].title}
          </Typography>
          {extraProductsCount > 0 && (
            <Typography
              variant="xsmallRegular"
              color={colors.foreground.tertiary}
            >
              +{extraProductsCount}{" "}
              {t(
                extraProductsCount === 1
                  ? "orders_oneItem"
                  : "orders_moreItems",
              )}
            </Typography>
          )}
        </View>
        <View style={styles.productInfoImages}>
          {products.map((product) => (
            <Image
              key={product.id}
              source={product.imgSrc}
              contentFit="fill"
              style={styles.productImage}
            />
          ))}
        </View>
      </View>
      <Divider />
      <View style={styles.total}>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {t("common_total")}
        </Typography>
        <Typography variant="mediumBold" color={colors.primary.base}>
          {formatPrice(total)}
        </Typography>
      </View>

      <View style={styles.actions}>
        <Button
          title={t("orders_detailButton")}
          variant="ghost"
          size="sm"
          onPress={onDetailsPress}
          style={styles.action}
        />
        {status === "onProgress" && (
          <Button
            title={t("orders_trackingButton")}
            variant="primary"
            size="sm"
            onPress={onTrackingPress}
            style={styles.action}
          />
        )}
      </View>
    </CardWrapper>
  );
};

export default OrderCard;
