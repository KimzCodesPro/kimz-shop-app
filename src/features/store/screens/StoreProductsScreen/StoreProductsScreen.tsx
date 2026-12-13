import { ProductCard } from "@/components/ui/card";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { FlatList } from "react-native";
import useStoreProductsScreen from "./useStoreProductsScreen";
import { gridStyles } from "@/styles";

const StoreProductsScreen = () => {
  const { t, products, openProductHandler } = useStoreProductsScreen();

  return (
    // Not scrollable: FlatList is the scroller here.
    <ScreenLayout
      renderTopBar={() => (
        <TopBar title={t("stores_storeProductsHeading")} goBack />
      )}
    >
      <FlatList
        data={products}
        numColumns={2}
        columnWrapperStyle={gridStyles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <ProductCard
            onPress={() => openProductHandler(index + 1)}
            productName={item.productName}
            brand={item.brand}
            price={item.price}
            discountPrice={item.salePrice}
            imgSrc={item.img}
            isFavorite={false}
            style={gridStyles.card}
          />
        )}
      />
    </ScreenLayout>
  );
};

export default StoreProductsScreen;
