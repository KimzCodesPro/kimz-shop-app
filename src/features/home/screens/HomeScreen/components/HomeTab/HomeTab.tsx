import { ProductCard, PromoBannerCard } from "@/components/ui/card";
import { Brand, Carousel } from "@/components/ui/display";
import { Gutter } from "@/components/ui/layout";
import { useTranslation } from "@/hooks";
import { usePathname, useRouter } from "expo-router";
import { View } from "react-native";
import Section from "../Section/Section";
import styles from "./HomeTab.styles";
import { HomeTabProps } from "./HomeTab.types";

const HomeTab = ({ slides, products, brands }: HomeTabProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <>
      <Gutter>
        <Carousel
          loop={true}
          autoplay={true}
          autoplayInterval={4000}
          data={slides}
          height={135}
          paginationDotType="circle"
          renderItem={(item) => (
            <PromoBannerCard
              key={item.id}
              title={item.title}
              shopName={item.shopName}
              imgSrc={item.img}
              onPress={() => {
                router.push({
                  pathname: "/products",
                  params: { filterBy: "tag", filterValue: item.tag },
                });
              }}
            />
          )}
        />
      </Gutter>
      <View style={styles.sectionsContainer}>
        {/* brand sections */}
        <Section
          itemHorizontalSpace="large"
          title={t("home_popularBrands")}
          actionBtn={{
            text: t("home_seeAll"),
            onPress: () => router.push("/home/brands"),
          }}
          items={brands}
          renderItem={(item) => (
            <Brand
              key={item.id}
              name={item.name}
              logo={item.logo}
              onPress={() =>
                router.push({
                  pathname: "/products",
                  params: { filterBy: "brandId", filterValue: item.id },
                })
              }
            />
          )}
        />
        {/* new arrivals section */}
        <Section
          title={t("home_newArrivals")}
          actionBtn={{
            text: t("home_seeAll"),
            onPress: () => router.push("/products/newArrival"),
          }}

          items={products}
          renderItem={(item) => (
            <ProductCard
              style={styles.product}
              onPress={() =>
                router.push({
                  pathname: "/product",
                  params: { itemId: item.id, from: pathname },
                })
              }
              isFavorite={false}
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              imgSrc={item.img}
            />
          )}
        />

        {/* Hot Deals sections */}
        <Section
          title={t("home_hotDeals")}
          actionBtn={{
            text: t("home_seeAll"),
            onPress: () => router.push("/products/hotDeals"),
          }}
          items={products.filter((item) => item.salePrice != null)}
          renderItem={(item) => (
            <ProductCard
              style={styles.product}
              onPress={() =>
                router.push({
                  pathname: "/product",
                  params: { itemId: item.id, from: pathname },
                })
              }
              isFavorite={false}
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              discountPrice={item.salePrice}
              imgSrc={item.img}
            />
          )}
        />
      </View>
    </>
  );
};

export default HomeTab;
