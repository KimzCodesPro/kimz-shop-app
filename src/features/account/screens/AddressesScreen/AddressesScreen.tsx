import { Button } from "@/components/ui/inputs";
import { ScreenLayout, VerticalScrollView } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";

import { BottomSheet } from "@/components/ui/overlay";
import { AddressDetails, AddressesList } from "./components";
import useAddressesScreen from "./useAddressesScreen";

const AddressesScreen = () => {
  const {
    t,
    direction,
    router,
    addressesList,
    defaultAddressId,
    addressBottomSheetRef,
    AddressOpenFullInfoHandler,
    addressSheetDismissHandler,
    selectedAddressInfo,
    deleteAddressHandler,
    editAddressHandler,
    selectedAddressId,
    setAddressAsDefaultHandler,
  } = useAddressesScreen();

  return (
    <>
      <ScreenLayout
        renderTopBar={() => <TopBar title={t("account_addressTitle")} goBack />}
      >
        <VerticalScrollView>
          <AddressesList
            items={addressesList}
            defaultAddressId={defaultAddressId}
            selectedAddressId={selectedAddressId}
            onPress={AddressOpenFullInfoHandler}
          />
        </VerticalScrollView>

        <Button
          title={t("account_addAddressTitle")}
          onPress={() => router.push("/account/addNewAddress")}
        />
      </ScreenLayout>
      {/* details of the address the user tapped */}
      <BottomSheet
        ref={addressBottomSheetRef}
        bottomSheetProps={{
          snapPoints: [direction === "rtl" ? "65%" : "59%"],
          onDismiss: addressSheetDismissHandler,
        }}
        title={t("account_addressDetailTitle")}
      >
        <BottomSheet.Content>
          {selectedAddressInfo && (
            <AddressDetails
              type={selectedAddressInfo.type}
              governorate={selectedAddressInfo.governorate}
              streetName={selectedAddressInfo.streetName}
              buildingNum={selectedAddressInfo.buildingNum}
              city={selectedAddressInfo.city}
              floorNum={selectedAddressInfo.floorNum}
              landMark={selectedAddressInfo.landMark}
              editHandler={editAddressHandler}
              deleteHandler={deleteAddressHandler}
              setAsDefaultHandler={setAddressAsDefaultHandler}
            />
          )}
        </BottomSheet.Content>
      </BottomSheet>
    </>
  );
};

export default AddressesScreen;
