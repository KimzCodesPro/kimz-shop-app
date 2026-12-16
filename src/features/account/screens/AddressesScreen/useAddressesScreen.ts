import { BottomSheetRef } from "@/components/ui/overlay";
import { useTranslation } from "@/hooks";
import addressesList from "@/mockData/addresses";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";

const useAddressesScreen = () => {
  const router = useRouter();

  const addressBottomSheetRef = useRef<BottomSheetRef | null>(null);

  const [defaultItemId, setDefaultItemId] = useState<string>("1");
  const [currentOpenedAddress, setCurrentOpenedAddress] = useState<
    string | null
  >(null);

  const selectedAddressInfo =
    addressesList.find((item) => item.id === currentOpenedAddress) ??
    addressesList[0];

  const AddressOpenFullInfoHandler = (id: string) => {
    setCurrentOpenedAddress(id);
    addressBottomSheetRef.current?.present();
  };

  const addressSheetDismissHandler = () => {
    setCurrentOpenedAddress(null);
  };

  const setAddressAsDefaultHandler = () => {
    if (currentOpenedAddress) {
      setDefaultItemId(currentOpenedAddress);
      addressBottomSheetRef.current?.dismiss();
    }
  };

  const deleteAddressHandler = () => {
    addressBottomSheetRef.current?.dismiss();
  };

  const editAddressHandler = () => {
    addressBottomSheetRef.current?.dismiss();
  };

  const { t } = useTranslation();

  return {
    t,
    addressesList,
    router,
    defaultItemId,
    addressBottomSheetRef,
    AddressOpenFullInfoHandler,
    addressSheetDismissHandler,
    selectedAddressInfo,
    deleteAddressHandler,
    editAddressHandler,
    setAddressAsDefaultHandler,
  };
};

export default useAddressesScreen;
