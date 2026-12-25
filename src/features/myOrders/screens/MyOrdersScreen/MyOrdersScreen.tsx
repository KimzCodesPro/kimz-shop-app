import { Tabs } from "@/components/ui/display";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { HISTORY_ORDERS_LIST, MY_ORDERS_LIST } from "@/mockData/orders";
import { ActiveOrders, OrderHistory } from "./components";

const MyOrdersScreen = () => {
  const { t } = useTranslation();

  return (
    <ScreenLayout
      hasTabBar
      renderTopBar={() => <TopBar title={t("orders_title")} />}
    >
      <Tabs
        initialTab="myOrders"
        tabs={[
          {
            tabPrefix: "myOrders",
            tabTitle: t("orders_tabActive"),
            tabContent: <ActiveOrders orders={MY_ORDERS_LIST} />,
          },
          {
            tabPrefix: "history",
            tabTitle: t("orders_tabHistory"),
            tabContent: <OrderHistory orders={HISTORY_ORDERS_LIST} />,
          },
        ]}
      />
    </ScreenLayout>
  );
};

export default MyOrdersScreen;
