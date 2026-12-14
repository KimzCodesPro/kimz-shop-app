import { productSample } from "@/assets/images";
import { ProductCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { FAVORITES_LIST, HAS_FAVORITES } from "@/mockData/favorites";
import createGridStyles from "@/styles/gridStyles";
import { usePathname, useRouter } from "expo-router";
import { FlatList } from "react-native";

const gridStyles = createGridStyles(2);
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
              style={gridStyles.item}
              imageHeight="large"
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              imgSrc={productSample}
              isFavorite
              onPress={() =>
                router.push({
                  pathname: "/product",
                  params: { itemId: index + 1, from: pathname },
                })
              }
            />
          )}
        />
      )}
    </ScreenLayout>
  );
};

export default FavoritesScreen;
