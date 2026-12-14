import { ProductCard, PromoBannerCard, StoreCard } from "@/components/ui/card";
import { Carousel } from "@/components/ui/display";
import { ScreenLayout, SectionTitle } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { createGridStyles } from "@/styles";
import { FlatList, View } from "react-native";
import styles from "./storeScreenStyles";
import useStoreScreen from "./useStoreScreen";

const COLUMNS = 2;
const gridStyles = createGridStyles(COLUMNS);

const StoreScreen = () => {
  const {
    t,
    store,
    slides,
    products,
    isFollowing,
    toggleFollowHandler,
    openAllProductsHandler,
    openProductHandler,
  } = useStoreScreen();

  return (
    // Not scrollable: FlatList is the scroller (header included). Nesting it in a
    // ScrollView would hand it unbounded height and render every item at once.
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("store_title")} goBack />}
    >
      <FlatList
        ListHeaderComponent={
          <View style={styles.header}>
            <StoreCard
              name={store.name}
              imgSrc={store.imgSrc}
              followerNumber={store.followerNumber}
              isFollowing={isFollowing}
              onFollowPress={toggleFollowHandler}
              // already on this store's page
              onPress={() => {}}
            />
            {/* same carousel as the home page */}
            <Carousel
              loop={true}
              autoplay={true}
              autoplayInterval={4000}
              data={slides}
              height={130}
              paginationDotType="circle"
              renderItem={(item) => (
                <PromoBannerCard
                  title={item.title}
                  shopName={item.shopName}
                  imgSrc={item.img}
                  onPress={() => {}}
                />
              )}
            />
            {/* "Products" + "See All" -> all store products */}
            <SectionTitle
              title={t("stores_storeProductsHeading")}
              actionBtn={{
                text: t("home_seeAll"),
                onPress: openAllProductsHandler,
              }}
            />
          </View>
        }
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
            style={gridStyles.item}
          />
        )}
      />
    </ScreenLayout>
  );
};

export default StoreScreen;
