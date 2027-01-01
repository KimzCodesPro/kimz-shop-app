import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import {
  ACTIVE_STAGE,
  ORDER_TRACKING,
  TRACKING_STEPS,
} from "@/mockData/orders";
import { ETABanner, ItemCard, TrackingTimeline } from "./components";
import { TRACKING_STAGE_LABEL } from "./components/TrackingTimeline/TrackingTimeline.constants";

const OrderTrackingScreen = () => {
  const { t } = useTranslation();
  const { item, trackingNumber, carrier, estimatedDelivery } = ORDER_TRACKING;

  return (
    <ScreenLayout
      scrollable
      renderTopBar={() => <TopBar title={t("orders_trackingTitle")} goBack />}
    >
      <ItemCard
        image={item.image}
        title={item.title}
        brand={item.brand}
        trackingNumber={trackingNumber}
      />
      <ETABanner
        title={`${t("orders_arriving")} ${estimatedDelivery}`}
        trackingStatus={t(TRACKING_STAGE_LABEL[ACTIVE_STAGE])}
        carrierName={carrier}
      />
      <TrackingTimeline steps={TRACKING_STEPS} activeStage={ACTIVE_STAGE} />
    </ScreenLayout>
  );
};

export default OrderTrackingScreen;
