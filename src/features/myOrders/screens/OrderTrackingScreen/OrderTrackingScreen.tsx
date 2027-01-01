import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import {
  ACTIVE_STAGE,
  ORDER_TRACKING,
  TRACKING_STEPS,
} from "@/mockData/orders";
import { ETABanner, TrackingTimeline } from "./components";

const OrderTrackingScreen = () => {
  const { t } = useTranslation();
  const { trackingNumber, carrier, estimatedDelivery } = ORDER_TRACKING;

  return (
    <ScreenLayout
      scrollable
      renderTopBar={() => <TopBar title={t("orders_trackingTitle")} goBack />}
    >
      <ETABanner
        title={`${t("orders_arriving")} ${estimatedDelivery}`}
        carrierName={carrier}
        trackingNumber={trackingNumber}
      />
      <TrackingTimeline steps={TRACKING_STEPS} activeStage={ACTIVE_STAGE} />
    </ScreenLayout>
  );
};

export default OrderTrackingScreen;
