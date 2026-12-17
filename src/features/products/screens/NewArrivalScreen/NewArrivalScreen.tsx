import { ProductCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Typography } from "@/components/ui/typography";
import { FlashList } from "@shopify/flash-list";
import styles from "./NewArrivalScreen.styles";
import useNewArrivalScreen from "./useNewArrivalScreen";

const NewArrivalScreen = () => {
  const { t, colors, products, openProductHandler } = useNewArrivalScreen();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("home_newArrivals")} goBack />}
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
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </ScreenLayout>
  );
};

export default NewArrivalScreen;
