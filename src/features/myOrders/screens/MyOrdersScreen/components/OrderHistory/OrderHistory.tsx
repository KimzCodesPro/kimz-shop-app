import { EmptyState } from "@/components/ui/feedback";
import { useTranslation } from "@/hooks";
import { HAS_HISTORY_ORDERS } from "@/mockData/orders";
import { useRouter } from "expo-router";
import OrderList from "../OrderList/OrderList";
import { OrderHistoryProps } from "./OrderHistory.types";

const OrderHistory = ({ orders }: OrderHistoryProps) => {
  const { t } = useTranslation();
  const router = useRouter();

  if (!HAS_HISTORY_ORDERS) {
    return (
      <EmptyState
        type="ordersHistory"
        variant="info"
        title={t("orders_emptyHistoryTitle")}
        description={t("orders_emptyHistoryDesc")}
        actionBtn={{
          title: t("common_startShopping"),
          onPress: () => {
            router.replace("/");
          },
        }}
      />
    );
  }

  return <OrderList orders={orders} />;
};

export default OrderHistory;
