import { productSample } from "@/assets/images";
import { ProductCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { usePathname, useRouter } from "expo-router";
import { FlatList } from "react-native";
import { FAVORITES_LIST, HAS_FAVORITES } from "./data";
import { gridStyles } from "@/styles";

const FavoritesScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("favorite_title")} goBack />}
    >
      {!HAS_FAVORITES ? (
        <EmptyState
          type="favorite"
          variant="danger"
          title={t("favorite_emptyTitle")}
          description={t("favorite_emptyDesc")}
          action={{
            title: t("favorite_exploreButton"),
            onPress: () => {
              router.replace("/");
            },
          }}
        />
      ) : (
        <FlatList
          data={FAVORITES_LIST}
          numColumns={2}
          columnWrapperStyle={gridStyles.row}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <ProductCard
              onPress={() =>
                router.push({
                  pathname: "/product",
                  params: { itemId: index + 1, from: pathname },
                })
              }
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              imgSrc={productSample}
              isFavorite
              style={gridStyles.card}
            />
          )}
        />
      )}
    </ScreenLayout>
  );
};

export default FavoritesScreen;
