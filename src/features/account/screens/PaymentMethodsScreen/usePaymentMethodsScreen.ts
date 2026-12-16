import { BottomSheetRef } from "@/components/ui/overlay";
import { useTranslation } from "@/hooks";
import paymentMethodsList from "@/mockData/paymentMethods";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";

const usePaymentMethodsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const paymentBottomSheetRef = useRef<BottomSheetRef | null>(null);

  // first card is the default when the screen opens
  const [selectedItemId, setSelectedItemId] = useState<string>("1");
  const [currentOpenedCardId, setCurrentOpenedCardId] = useState<string | null>(null);

  const selectedCardInfo =
    paymentMethodsList.find((item) => item.id === currentOpenedCardId) ??
    paymentMethodsList[0];

  const cardOpenFullInfoHandler = (id: string) => {
    setCurrentOpenedCardId(id);
    paymentBottomSheetRef.current?.present();
  };

  const setCardAsDefaultHandler = () => {
    if (currentOpenedCardId) {
      setSelectedItemId(currentOpenedCardId);
      paymentBottomSheetRef.current?.dismiss();
    }
  };

  const deleteCardHandler = () => {
    paymentBottomSheetRef.current?.dismiss();
  };

  const addNewCardHandler = () => {
    router.push("/account/addNewPaymentMethod");
  };

  return {
    t,
    paymentMethodsList,
    selectedItemId,
    paymentBottomSheetRef,
    cardOpenFullInfoHandler,
    selectedCardInfo,
    setCardAsDefaultHandler,
    deleteCardHandler,
    addNewCardHandler,
  };
};

export default usePaymentMethodsScreen;
