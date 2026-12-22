import { BottomSheetRef } from "@/components/ui/overlay";
import { useTranslation } from "@/hooks";
import paymentMethodsList from "@/mockData/paymentMethods";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";

const usePaymentMethodsScreen = () => {
  const { t, direction } = useTranslation();
  const router = useRouter();

  const paymentBottomSheetRef = useRef<BottomSheetRef | null>(null);

  // first payment method is the default when the screen opens
  const [defaultPaymentMethodId, setDefaultPaymentMethodId] =
    useState<string>("1");
  const [activePaymentMethodId, setActivePaymentMethodId] = useState<
    string | null
  >(null);

  const selectedPaymentMethodInfo = paymentMethodsList.find(
    (item) => item.id === activePaymentMethodId,
  );

  const paymentMethodOpenFullInfoHandler = (id: string) => {
    setActivePaymentMethodId(id);
    paymentBottomSheetRef.current?.present();
  };

  const paymentMethodSheetDismissHandler = () => {
    setActivePaymentMethodId(null);
  };

  const setPaymentMethodAsDefaultHandler = () => {
    if (activePaymentMethodId) {
      setDefaultPaymentMethodId(activePaymentMethodId);
      paymentBottomSheetRef.current?.dismiss();
    }
  };

  const deletePaymentMethodHandler = () => {
    paymentBottomSheetRef.current?.dismiss();
  };

  const addNewPaymentMethodHandler = () => {
    router.push("/account/addNewPaymentMethod");
  };

  return {
    t,
    direction,
    paymentMethodsList,
    defaultPaymentMethodId,
    activePaymentMethodId,
    paymentBottomSheetRef,
    paymentMethodOpenFullInfoHandler,
    paymentMethodSheetDismissHandler,
    selectedPaymentMethodInfo,
    setPaymentMethodAsDefaultHandler,
    deletePaymentMethodHandler,
    addNewPaymentMethodHandler,
  };
};

export default usePaymentMethodsScreen;
