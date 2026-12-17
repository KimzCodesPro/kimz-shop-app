import { Button } from "@/components/ui/inputs";
import { ScreenLayout, VerticalScrollView } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { BottomSheet } from "@/components/ui/overlay";
import { PaymentMethodDetails, PaymentMethodsList } from "./components";
import styles from "./PaymentMethodsScreen.styles";
import usePaymentMethodsScreen from "./usePaymentMethodsScreen";

const PaymentMethodsScreen = () => {
  const {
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
  } = usePaymentMethodsScreen();

  return (
    <>
      <ScreenLayout
        renderTopBar={() => (
          <TopBar title={t("common_paymentMethods")} goBack />
        )}
      >
        <VerticalScrollView>
          <PaymentMethodsList
            items={paymentMethodsList}
            defaultPaymentMethodId={defaultPaymentMethodId}
            selectedPaymentMethodId={selectedPaymentMethodId}
            onPress={paymentMethodOpenFullInfoHandler}
            style={styles.list}
          />
        </VerticalScrollView>

        <Button
          title={t("common_addNewCard")}
          onPress={addNewPaymentMethodHandler}
        />
      </ScreenLayout>
      {/* details of the card the user tapped */}
      <BottomSheet
        ref={paymentBottomSheetRef}
        bottomSheetProps={{
          snapPoints: [direction === "rtl" ? "45%" : "42%"],
          onDismiss: paymentMethodSheetDismissHandler,
        }}
        title={t("account_paymentDetailTitle")}
      >
        <BottomSheet.Content>
          {selectedPaymentMethodInfo && (
            <PaymentMethodDetails
              cardType={selectedPaymentMethodInfo.cardType}
              cardNumber={selectedPaymentMethodInfo.cardNumber}
              expiryDate={selectedPaymentMethodInfo.expiryDate}
              cardHolderName={selectedPaymentMethodInfo.cardHolderName}
              setAsDefaultHandler={setPaymentMethodAsDefaultHandler}
              deleteHandler={deletePaymentMethodHandler}
            />
          )}
        </BottomSheet.Content>
      </BottomSheet>
    </>
  );
};

export default PaymentMethodsScreen;
