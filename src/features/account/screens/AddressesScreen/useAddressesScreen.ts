import { BottomSheetRef } from "@/components/ui/overlay";
import { useTranslation } from "@/hooks";
import addressesList from "@/mockData/addresses";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";

const useAddressesScreen = () => {
  const router = useRouter();

  const addressBottomSheetRef = useRef<BottomSheetRef | null>(null);

  const [defaultAddressId, setDefaultAddressId] = useState<string>("1");
  const [activeAddressId, setActiveAddressId] = useState<string | null>(
    null,
  );

  const selectedAddressInfo = addressesList.find(
    (item) => item.id === activeAddressId,
  );

  const AddressOpenFullInfoHandler = (id: string) => {
    setActiveAddressId(id);
    addressBottomSheetRef.current?.present();
  };

  const addressSheetDismissHandler = () => {
    setActiveAddressId(null);
  };

  const setAddressAsDefaultHandler = () => {
    if (activeAddressId) {
      setDefaultAddressId(activeAddressId);
      addressBottomSheetRef.current?.dismiss();
    }
  };

  const deleteAddressHandler = () => {
    addressBottomSheetRef.current?.dismiss();
  };

  const editAddressHandler = () => {
    addressBottomSheetRef.current?.dismiss();
  };

  const { t, direction } = useTranslation();

  return {
    t,
    direction,
    addressesList,
    router,
    defaultAddressId,
    activeAddressId,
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
