import { Button, CheckBox, TextInput } from "@/components/ui/inputs";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Typography } from "@/components/ui/typography";
import { Pressable, View } from "react-native";
import styles from "./AddNewPaymentMethodScreen.styles";
import useAddNewPaymentMethodScreen from "./useAddNewPaymentMethodScreen";

const AddNewPaymentMethodScreen = () => {
  const {
    t,
    colors,
    isDefault,
    toggleDefaultHandler,
    expiryDate,
    expiryDateChangeHandler,
  } = useAddNewPaymentMethodScreen();

  return (
    <ScreenLayout
      scrollable
      renderTopBar={() => <TopBar title={t("common_addNewCard")} goBack />}
    >
      <View style={styles.form}>
        <TextInput
          label={t("account_addCardNumber")}
          placeholder={t("account_addCardPlaceholderNumber")}
          icon="credit-card"
          value=""
          maxLength={19}
          keyboardType="number-pad"
        />
        <TextInput
          label={t("account_addCardName")}
          placeholder={t("account_addCardPlaceholderName")}
          icon="user"
          value=""
          maxLength={26}
        />
        <TextInput
          label={t("account_addCardExpiry")}
          placeholder={t("account_addCardPlaceholderExpiry")}
          icon="history"
          value={expiryDate}
          onChangeText={expiryDateChangeHandler}
          maxLength={5}
          keyboardType="number-pad"
        />
        <TextInput
          label={t("account_addCardCvv")}
          placeholder={t("account_addCardPlaceholderCvv")}
          icon="lock"
          value=""
          maxLength={3}
          keyboardType="number-pad"
        />
        {/* set as default */}
        <Pressable style={styles.setDefault} onPress={toggleDefaultHandler}>
          <CheckBox isChecked={isDefault} />
          <Typography variant="smallRegular" color={colors.foreground.primary}>
            {t("account_addCardSetDefault")}
          </Typography>
        </Pressable>
      </View>

      <Button
        title={t("account_addCardSave")}
        onPress={() => {}}
        style={styles.submitButton}
      />
    </ScreenLayout>
  );
};

export default AddNewPaymentMethodScreen;
