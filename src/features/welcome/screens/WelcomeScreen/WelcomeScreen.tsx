import { Carousel } from "@/components/ui/display";
import { Button, LanguageSwitcher } from "@/components/ui/inputs";
import { ScreenLayout } from "@/components/ui/layout";
import { useTranslation } from "@/hooks";
import { WELCOME_SLIDES } from "@/mockData/welcome";
import { router } from "expo-router";
import { View } from "react-native";
import { CarouselItem } from "./components";
import styles from "./WelcomeScreen.styles";

const WelcomeScreen = () => {
  const { t } = useTranslation();

  const slides = WELCOME_SLIDES.map((slide) => ({
    ...slide,
    title: t(slide.title),
    description: t(slide.description),
  }));

  return (
    <ScreenLayout contentContainerStyle={styles.container}>
      <LanguageSwitcher style={styles.languageSwitcher} />
      <Carousel
        style={styles.carousel}
        autoplay={true}
        autoplayInterval={4000}
        data={slides}
        height={510}
        paginationDotType="pill"
        renderItem={(item) => <CarouselItem {...item} />}
      />
      <View style={styles.actions}>
        <Button
          title={t("onBoarding_createAccountButton")}
          onPress={() => router.replace("/createAccount")}
        />
        <Button
          style={styles.linkButton}
          title={t("onBoarding_alreadyHaveAccount")}
          variant="link"
          onPress={() => router.replace("/login")}
        />
      </View>
    </ScreenLayout>
  );
};

export default WelcomeScreen;
