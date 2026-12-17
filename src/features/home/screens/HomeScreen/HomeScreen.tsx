import { userSample } from "@/assets/images";
import { TextInput } from "@/components/ui/inputs";
import { Gutter, ScreenLayout } from "@/components/ui/layout";
import { Tabs } from "@/components/ui/display";
import { useTranslation } from "@/hooks";
import { BRANDS_LIST } from "@/mockData/brands";
import { CATEGORIES_LIST } from "@/mockData/categories";
import { PRODUCTS_LIST, PRODUCTS_SLIDES } from "@/mockData/products";
import { useRouter } from "expo-router";
import { Pressable } from "react-native";
import { CategoryTab, HomeHeader, HomeTab } from "./components";
import styles from "./HomeScreen.styles";

const HomeScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <ScreenLayout
      paddingSides="none"
      scrollable
      hasTabBar
      contentContainerStyle={styles.container}
    >
      <Gutter>
        <HomeHeader
          userName={t("home_greeting", { name: "Jonathan" })}
          meta={t("home_greetingSub")}
          imgSrc={userSample}
          notificationsBeenRead={true}
          onUserPress={() => router.navigate("/account")}
          onFavoritePress={() => router.push("/favorites")}
          onNotificationPress={() => router.push("/notifications")}
        />
      </Gutter>
      <Gutter>
        <Pressable onPress={() => router.push("/search")}>
          <TextInput
            icon="search"
            value=""
            placeholder={t("home_searchPlaceholder")}
            style={styles.searchInput}
          />
        </Pressable>
      </Gutter>
      <Tabs
        withGutter
        defaultTab="home"
        items={[
          {
            tabPrefix: "home",
            tabTitle: t("home_tabHome"),
            tabContent: (
              <HomeTab
                slides={PRODUCTS_SLIDES}
                products={PRODUCTS_LIST}
                brands={BRANDS_LIST}
              />
            ),
          },
          {
            tabPrefix: "category",
            tabTitle: t("home_tabCategory"),
            tabContent: <CategoryTab categories={CATEGORIES_LIST} />,
          },
        ]}
      />
    </ScreenLayout>
  );
};

export default HomeScreen;
