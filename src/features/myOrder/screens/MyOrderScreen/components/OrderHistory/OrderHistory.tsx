import { EmptyState } from "@/components/ui/feedback";
import { useTranslation } from "@/hooks";
import { HAS_HISTORY_ORDERS } from "@/mockData/orders";
import OrderList from "../OrderList/OrderList";
import { OrderHistoryProps } from "./OrderHistory.types";

const OrderHistory = ({ orders }: OrderHistoryProps) => {
  const { t } = useTranslation();

  if (!HAS_HISTORY_ORDERS) {
    return (
      <EmptyState
        type="ordersHistory"
        variant="info"
        title={t("orders_emptyHistoryTitle")}
        description={t("orders_emptyHistoryDesc")}
      />
    );
  }

  return <OrderList orders={orders} />;
};

export default OrderHistory;
