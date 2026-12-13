import { ProductCard } from "@/components/ui/card";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Typography } from "@/components/ui/typography";
import { useTheme, useTranslation } from "@/hooks";
import { FlashList } from "@shopify/flash-list";
import { usePathname, useRouter } from "expo-router";
import { PRODUCTS_LIST } from "../../data";
import styles from "./hotDealsScreenStyles";
import { gridItemStyle } from "@/styles";

const HotDealsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const colors = useTheme();

  const products = PRODUCTS_LIST.filter((item) => item.salePrice != null);
  const productsCount = products.length;

  return (
    // Not scrollable: FlashList is the scroller here. Nesting it in a
    // ScrollView would hand it unbounded height and kill recycling.
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("home_hotDeals")} goBack />}
    >
      <FlashList
        data={products}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Typography variant="smallRegular" color={colors.foreground.tertiary}>
            {t("home_categoryProductCount", { count: productsCount })}
          </Typography>
        }
        ListHeaderComponentStyle={styles.listHeader}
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
            discountPrice={item.salePrice}
            imgSrc={item.img}
            isFavorite={false}
            style={gridItemStyle(index)}
          />
        )}
      />
    </ScreenLayout>
  );
};

export default HotDealsScreen;
