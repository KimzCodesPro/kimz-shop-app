import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import {
  ACTIVE_STAGE,
  ORDER_TRACKING,
  TRACKING_STEPS,
} from "@/mockData/orders";
import { useLocalSearchParams } from "expo-router";
import { TrackingInfoCard, TrackingTimeline } from "./components";
import styles from "./OrderTrackingScreen.styles";

const OrderTrackingScreen = () => {
  const { orderId } = useLocalSearchParams<{
    orderId: string;
  }>();
  console.log(orderId);
  const { t } = useTranslation();
  const { trackingNumber, carrier, estimatedDelivery } = ORDER_TRACKING;

  return (
    <ScreenLayout
      scrollable
      renderTopBar={() => <TopBar title={t("orders_trackingTitle")} goBack />}
      contentContainerStyle={styles.content}
    >
      <TrackingInfoCard
        arrivingDate={estimatedDelivery}
        carrierName={carrier}
        trackingNumber={trackingNumber}
      />
      <TrackingTimeline steps={TRACKING_STEPS} activeStage={ACTIVE_STAGE} />
    </ScreenLayout>
  );
};

export default OrderTrackingScreen;
