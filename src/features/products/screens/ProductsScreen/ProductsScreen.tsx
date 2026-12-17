import { ProductCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Typography } from "@/components/ui/typography";
import { FlashList } from "@shopify/flash-list";
import styles from "./ProductsScreen.styles";
import useProductsScreen from "./useProductsScreen";

const ProductsScreen = () => {
  const { t, colors, products, openProductHandler } = useProductsScreen();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("products_title")} goBack />}
    >
      {products.length === 0 ? (
        <EmptyState
          type="products"
          variant="warning"
          title={t("products_emptyTitle")}
          description={t("products_emptyDesc")}
        />
      ) : (
        <FlashList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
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
          renderItem={({ item, index }) => (
            <ProductCard
              onPress={() => openProductHandler(item.id)}
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              discountPrice={item.salePrice}
              imgSrc={item.img}
              isFavorite={false}
              style={index % 2 === 0 ? styles.cardStart : styles.cardEnd}
              imageHeight="large"
            />
          )}
        />
      )}
    </ScreenLayout>
  );
};

export default ProductsScreen;
