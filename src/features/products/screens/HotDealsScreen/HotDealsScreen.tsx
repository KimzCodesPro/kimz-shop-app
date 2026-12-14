import { ProductCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Typography } from "@/components/ui/typography";
import { createGridStyles } from "@/styles";
import { FlatList } from "react-native";
import styles from "./hotDealsScreenStyles";
import useHotDealsScreen from "./useHotDealsScreen";

const COLUMNS = 2;
const gridStyles = createGridStyles(COLUMNS);

const HotDealsScreen = () => {
  const { t, colors, products, openProductHandler } = useHotDealsScreen();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("home_hotDeals")} goBack />}
    >
      {products.length === 0 ? (
        <EmptyState
          type="products"
          variant="warning"
          title={t("products_emptyTitle")}
          description={t("products_emptyDesc")}
        />
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          columnWrapperStyle={gridStyles.row}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Typography
              variant="smallRegular"
              color={colors.foreground.tertiary}
            >
              {t("common_productCount", { count: products.length })}
            </Typography>
          }
          ListHeaderComponentStyle={styles.listHeader}
          renderItem={({ item }) => (
            <ProductCard
              onPress={() => openProductHandler(item.id)}
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              discountPrice={item.salePrice}
              imgSrc={item.img}
              isFavorite={false}
              style={gridStyles.item}
              imageHeight="large"
            />
          )}
        />
      )}
    </ScreenLayout>
  );
};

export default HotDealsScreen;
