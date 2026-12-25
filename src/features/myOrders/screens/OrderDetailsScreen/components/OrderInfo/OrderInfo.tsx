import { CardWrapper } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/feedback";
import { Divider } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { ORDER_STATUS_CONFIG } from "@/features/myOrders/constants/order.constants";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { OrderInfoProps } from "./OrderInfo.types";
import useOrderInfoStyles from "./useOrderInfoStyles";

const OrderInfo = ({ order, style }: OrderInfoProps) => {
  const { styles, colors } = useOrderInfoStyles();
  const { t } = useTranslation();

  return (
    <CardWrapper style={style}>
      <View style={styles.row}>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {t("orders_detailsOrderNumber")}
        </Typography>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {order.orderNumber}
        </Typography>
      </View>
      <Divider space="sm" />
      <View style={styles.row}>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {t("orders_detailsPlaced")}
        </Typography>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {order.placedAt}
        </Typography>
      </View>
      <Divider space="sm" />
      <View style={[styles.row, styles.lastRow]}>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {t("orders_detailsStatus")}
        </Typography>
        <StatusPill
          color={ORDER_STATUS_CONFIG[order.status].color}
          label={t(ORDER_STATUS_CONFIG[order.status].label)}
        />
      </View>
    </CardWrapper>
  );
};

export default OrderInfo;
