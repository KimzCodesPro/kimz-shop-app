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
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<
    string | null
  >(null);

  const selectedPaymentMethodInfo = paymentMethodsList.find(
    (item) => item.id === selectedPaymentMethodId,
  );

  const paymentMethodOpenFullInfoHandler = (id: string) => {
    setSelectedPaymentMethodId(id);
    paymentBottomSheetRef.current?.present();
  };

  const paymentMethodSheetDismissHandler = () => {
    setSelectedPaymentMethodId(null);
  };

  const setPaymentMethodAsDefaultHandler = () => {
    if (selectedPaymentMethodId) {
      setDefaultPaymentMethodId(selectedPaymentMethodId);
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
    selectedPaymentMethodId,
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
