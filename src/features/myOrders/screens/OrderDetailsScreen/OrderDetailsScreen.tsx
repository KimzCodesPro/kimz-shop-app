import {
  Gutter,
  ScreenLayout,
  VerticalScrollView,
} from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { ORDER, ORDER_ITEMS, ORDER_SUMMARY } from "@/mockData/orders";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ItemList,
  OrderDetailsStickyFooter,
  OrderInfo,
  OrderSummary,
  Payment,
  SectionHeader,
  ShippingAddress,
} from "./components";
import styles from "./OrderDetailsScreen.styles";

const OrderDetailsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { status } = useLocalSearchParams<{
    status: "onProgress" | "completed" | "canceled";
  }>();

  const trackOrderHandler = () =>
    router.push({
      pathname: "/myOrders/orderTracking",
      params: { status },
    });

  return (
    <ScreenLayout
      paddingSides="none"
      hasTopBarGap={false}
      renderTopBar={() => (
        <Gutter>
          <TopBar title={t("orders_detailsTitle")} goBack />
        </Gutter>
      )}
      contentContainerStyle={styles.content}
    >
      <VerticalScrollView>
        {/* Order Information Section */}
        <Gutter>
          <SectionHeader title={t("orders_detailsOrderInfo")} isFirst />
          <OrderInfo order={ORDER} />
        </Gutter>
        {/* Order Items Section */}
        <Gutter>
          <SectionHeader title={t("orders_detailsItems", { count: 3 })} />
          <ItemList items={ORDER_ITEMS} />
        </Gutter>

        {/* shipping address section */}
        <Gutter>
          <SectionHeader title={t("common_shippingAddress")} />
          <ShippingAddress
            type="home"
            userName="John Doe"
            address="Building 14, Smouha, Alexandria, EG"
            phoneNumber="0100 234 6578"
          />
        </Gutter>
        {/* payment section */}
        <Gutter>
          <SectionHeader title={t("orders_detailsPayment")} />
          <Payment type="Visa" cardNumber="1234" />
        </Gutter>

        {/* Order Summary Section */}
        <Gutter>
          <SectionHeader title={t("common_orderSummary")} />
          <OrderSummary summary={ORDER_SUMMARY} />
        </Gutter>
      </VerticalScrollView>
      {/* only an order still on its way can be tracked */}
      {status === "onProgress" && (
        <OrderDetailsStickyFooter onPress={trackOrderHandler} />
      )}
    </ScreenLayout>
  );
};

export default OrderDetailsScreen;
