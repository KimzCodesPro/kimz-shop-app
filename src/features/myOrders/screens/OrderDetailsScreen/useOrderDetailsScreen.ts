import { useTranslation } from "@/hooks";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

const useOrderDetailsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const [cancelConfirm, setCancelConfirm] = useState(false);

  const trackOrderHandler = () =>
    router.push({
      pathname: "/myOrders/orderTracking",
      params: { orderId: id },
    });

  // TODO: cancel the order through the API once it exists
  const cancelOrderHandler = () => setCancelConfirm(false);

  return {
    t,
    cancelConfirm,
    setCancelConfirm,
    trackOrderHandler,
    cancelOrderHandler,
  };
};

export default useOrderDetailsScreen;
