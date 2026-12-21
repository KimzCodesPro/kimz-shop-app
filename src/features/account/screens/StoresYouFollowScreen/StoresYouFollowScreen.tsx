import { StoreCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { HAS_STORES, STORES_LIST } from "@/mockData/stores";
import { FlashList } from "@shopify/flash-list";
import { useRouter } from "expo-router";
import { View } from "react-native";
import styles from "./StoresYouFollowScreen.styles";

const StoresYouFollowScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <ScreenLayout
      renderTopBar={() => (
        <TopBar title={t("account_storesYouFollow")} goBack />
      )}
    >
      {!HAS_STORES ? (
        <EmptyState
          type="storesFollow"
          variant="secondary"
          title={t("stores_emptyTitle")}
          description={t("stores_emptyDesc")}
          actionBtn={{
            title: t("stores_browseButton"),
            onPress: () => {
              router.replace("/");
            },
          }}
        />
      ) : (
        <FlashList
          data={STORES_LIST}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <StoreCard
              name={item.name}
              imgSrc={item.imgSrc}
              followerNumber={item.followerNumber}
              // every store in this list is followed; pressing unfollows
              isFollowing={true}
              onFollowPress={() => {}}
              onPress={() => router.push("/store")}
            />
          )}
        />
      )}
    </ScreenLayout>
  );
};

export default StoresYouFollowScreen;
