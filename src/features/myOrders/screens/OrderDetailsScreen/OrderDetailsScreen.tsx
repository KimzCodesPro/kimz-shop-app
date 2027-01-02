import { Button } from "@/components/ui/inputs";
import {
  Gutter,
  ScreenLayout,
  SectionTitle,
  VerticalScrollView,
} from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Modal } from "@/components/ui/overlay";
import { ORDER, ORDER_ITEMS, ORDER_SUMMARY } from "@/mockData/orders";
import { View } from "react-native";
import {
  ItemList,
  OrderDetailsStickyFooter,
  OrderInfo,
  OrderSummary,
  Payment,
  ShippingAddress,
} from "./components";
import styles from "./OrderDetailsScreen.styles";
import useOrderDetailsScreen from "./useOrderDetailsScreen";

const OrderDetailsScreen = () => {
  const {
    t,
    cancelConfirm,
    setCancelConfirm,
    trackOrderHandler,
    cancelOrderHandler,
  } = useOrderDetailsScreen();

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
          <SectionTitle
            title={t("orders_detailsOrderInfo")}
            size="sm"
            style={styles.sectionTitle}
          />
          <OrderInfo order={ORDER} />
        </Gutter>
        {/* Order Items Section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("orders_detailsItems", { count: 3 })}
            size="sm"
            style={styles.sectionTitle}
          />

          <ItemList items={ORDER_ITEMS} />
        </Gutter>

        {/* shipping address section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("common_shippingAddress")}
            size="sm"
            style={styles.sectionTitle}
          />
          <ShippingAddress
            type="home"
            userName="John Doe"
            address="Building 14, Smouha, Alexandria, EG"
            phoneNumber="0100 234 6578"
          />
        </Gutter>
        {/* payment section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("orders_detailsPayment")}
            size="sm"
            style={styles.sectionTitle}
          />
          <Payment type="Visa" cardNumber="1234" />
        </Gutter>

        {/* Order Summary Section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("common_orderSummary")}
            size="sm"
            style={styles.sectionTitle}
          />
          <OrderSummary summary={ORDER_SUMMARY} />
        </Gutter>
      </VerticalScrollView>
      {/* only an order still on its way can be tracked */}
      <OrderDetailsStickyFooter
        onCancel={() => setCancelConfirm(true)}
        onTrack={trackOrderHandler}
      />
      {/* cancel order dialog */}
      <Modal
        title={t("orders_cancelDialogTitle")}
        description={t("orders_cancelDialogDesc", {
          number: ORDER.orderNumber,
        })}
        visible={cancelConfirm}
      >
        <View style={styles.cancelModalContent}>
          <Button
            title={t("orders_cancelDialogKeep")}
            onPress={() => setCancelConfirm(false)}
          />
          <Button
            variant="link-danger"
            title={t("orders_detailsCancelButton")}
            onPress={cancelOrderHandler}
          />
        </View>
      </Modal>
    </ScreenLayout>
  );
};

export default OrderDetailsScreen;
