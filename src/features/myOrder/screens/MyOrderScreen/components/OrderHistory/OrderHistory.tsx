import { EmptyState } from "@/components/ui/feedback";
import { useTranslation } from "@/hooks";
import OrderList from "../OrderList/OrderList";
import { OrderHistoryProps } from "./OrderHistory.types";

const OrderHistory = ({ orders }: OrderHistoryProps) => {
  const { t } = useTranslation();

  if (orders.length === 0) {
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
