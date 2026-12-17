import { Button, LanguageSwitcher, TextInput } from "@/components/ui/inputs";
import { ScreenLayout } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { useTheme, useTranslation } from "@/hooks";
import { router } from "expo-router";
import { View } from "react-native";
import { AuthHeader } from "../../components";
import styles from "./CreateAccountScreen.styles";

const CreateAccountScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();

  return (
    <ScreenLayout dismissKeyboardOnTap contentContainerStyle={styles.container}>
      <LanguageSwitcher style={styles.languageSwitcher} />
      <AuthHeader
        title={t("auth_createAccountTitle")}
        subtitle={t("auth_createAccountSubtitle")}
      />

      <View style={styles.formContainer}>
        <TextInput
          icon="user"
          label={t("common_fieldUserName")}
          placeholder={t("common_placeholderUserName")}
          value=""
        />
        <TextInput
          icon="mail"
          label={t("common_fieldEmail")}
          placeholder={t("common_placeholderEmail")}
          value=""
        />
        <TextInput
          type="password"
          label={t("auth_fieldNewPassword")}
          placeholder={t("auth_placeholderPassword")}
          value=""
        />
      </View>
      <View style={styles.actions}>
        <Button title={t("auth_createAccountTitle")} onPress={() => {}} />
        {/* second option row - dont have an account  */}
        <View style={styles.secondActionRow}>
          <Typography
            variant="smallRegular"
            color={colors.foreground.secondary}
          >
            {t("auth_haveAccountLabel")}
          </Typography>
          <Button
            title={t("auth_signInButton")}
            variant="link"
            size="sm"
            onPress={() => router.push("/login")}
            style={styles.secondActionCreateAccountButton}
          />
        </View>
      </View>
    </ScreenLayout>
  );
};

export default CreateAccountScreen;
