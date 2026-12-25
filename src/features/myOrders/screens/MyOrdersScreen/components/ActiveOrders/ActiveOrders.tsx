import { EmptyState } from "@/components/ui/feedback";
import { useTranslation } from "@/hooks";
import { HAS_MY_ORDERS } from "@/mockData/orders";
import { useRouter } from "expo-router";
import OrderList from "../OrderList/OrderList";
import { ActiveOrdersProps } from "./ActiveOrders.types";

const ActiveOrders = ({ orders }: ActiveOrdersProps) => {
  const { t } = useTranslation();
  const router = useRouter();

  if (!HAS_MY_ORDERS) {
    return (
      <EmptyState
        type="ordersActive"
        variant="info"
        title={t("orders_emptyActiveTitle")}
        description={t("orders_emptyActiveDesc")}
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

export default ActiveOrders;
