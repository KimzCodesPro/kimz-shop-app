import { EmptyState } from "@/components/ui/feedback";
import { Button } from "@/components/ui/inputs";
import { Divider, ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { BottomSheet } from "@/components/ui/overlay";
import { FlashList } from "@shopify/flash-list";
import { CartItem, CartPriceInfo } from "./components";
import styles from "./MyCartScreen.styles";
import useMyCartScreen from "./useMyCartScreen";

const MyCartScreen = () => {
  const {
    t,
    productId,
    from,
    hasCartItems,
    cartItems,
    checkoutBottomSheetRef,
    hasSelectedItems,
    subtotal,
    shipping,
    total,
    handleItemSelected,
    handleQuantityChange,
    startShoppingHandler,
    openCheckoutSheetHandler,
    checkoutHandler,
  } = useMyCartScreen();
  // const  backToProduct = ;
  return (
    <>
      <ScreenLayout
        hasTabBar
        renderTopBar={() =>
          // opened from a product: show back arrow to that product
          // opened from the tab bar: no back arrow
          productId ? (
            <TopBar
              title={t("myCart_title")}
              goBack
              forceBack={{
                pathname: "/product",
                params: { itemId: productId, from },
              }}
            />
          ) : (
            <TopBar title={t("myCart_title")} />
          )
        }
      >
        {!hasCartItems ? (
          <EmptyState
            type="cart"
            variant="info"
            title={t("myCart_emptyTitle")}
            description={t("myCart_emptyDesc")}
            actionBtn={{
              title: t("common_startShopping"),
              onPress: startShoppingHandler,
            }}
          />
        ) : (
          <>
            <FlashList
              data={cartItems}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => <Divider space="lg" />}
              renderItem={({ item }) => (
                <CartItem
                  itemId={item.id}
                  image={item.image}
                  product={item.title}
                  color={item.color}
                  price={item.price}
                  quantity={item.quantity}
                  selected={item.selected}
                  onItemSelected={handleItemSelected}
                  onQuantityChange={handleQuantityChange}
                />
              )}
            />
            <Button
              title={t("myCart_proceed")}
              onPress={openCheckoutSheetHandler}
              disabled={!hasSelectedItems}
            />
          </>
        )}
      </ScreenLayout>
      {/* checkout bottom sheet */}
      <BottomSheet
        title={t("common_orderSummary")}
        ref={checkoutBottomSheetRef}
        bottomSheetProps={{
          snapPoints: ["35%"],
        }}
      >
        <BottomSheet.Content>
          <CartPriceInfo
            subtotal={subtotal}
            shipping={shipping}
            total={total}
          />
          <Button
            style={styles.checkOutButton}
            title={t("myCart_checkout")}
            onPress={checkoutHandler}
          />
        </BottomSheet.Content>
      </BottomSheet>
    </>
  );
};

export default MyCartScreen;
