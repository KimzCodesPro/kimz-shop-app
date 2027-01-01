import { useTheme, useTranslation } from "@/hooks";
import {
  PRODUCT_COLORS,
  PRODUCT_IMAGES,
  PRODUCT_ORIGINAL_PRICE,
  PRODUCT_PRICE,
  PRODUCT_STORE,
} from "@/mockData/products";
import { calculateDiscountPercentage } from "@/utils";
import { Href, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

const useProductDetailsScreen = () => {
  const colors = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  // route params arrive as strings, e.g. { itemId: "1", from: "/favorites" }
  // `from` is the screen that opened this product, used for the back button
  const { itemId, from } = useLocalSearchParams<{
    itemId: string;
    from?: string;
  }>();
  const productId = +itemId;
  const backTo = from as Href | undefined;
  // first color is selected by default
  const [selectedColor, setSelectedColor] = useState(PRODUCT_COLORS[0].name);
  const [quantity, setQuantity] = useState(1);
  const [isFollowingStore, setIsFollowingStore] = useState(false);
  const totalPrice = PRODUCT_PRICE * quantity;
  // pre-discount total, shown crossed out; undefined when there is no discount
  const originalTotalPrice = PRODUCT_ORIGINAL_PRICE
    ? PRODUCT_ORIGINAL_PRICE * quantity
    : undefined;
  // e.g. "-20%", or "" when there is no discount
  const discountPercentage = PRODUCT_ORIGINAL_PRICE
    ? calculateDiscountPercentage(PRODUCT_ORIGINAL_PRICE, PRODUCT_PRICE)
    : "";

  const addToCartHandler = () => {
    // TODO: add { productId, selectedColor, quantity } to the cart
  };

  const toggleFollowStoreHandler = () => {
    setIsFollowingStore((prev) => !prev);
  };

  const openStoreHandler = () => {
    router.push("/store");
  };

  const openCartHandler = () => {
    router.push({
      pathname: "/myCart",
      // the cart sends `from` back, so this screen's back button keeps working
      params: { productId, from },
    });
  };

  return {
    t,
    colors,
    productId,
    backTo,
    productImages: PRODUCT_IMAGES,
    store: PRODUCT_STORE,
    colorPalette: PRODUCT_COLORS,
    selectedColor,
    colorChangeHandler: setSelectedColor,
    quantity,
    quantityChangeHandler: setQuantity,
    unitPrice: PRODUCT_PRICE,
    totalPrice,
    originalTotalPrice,
    discountPercentage,
    addToCartHandler,
    isFollowingStore,
    toggleFollowStoreHandler,
    openStoreHandler,
    openCartHandler,
  };
};

export default useProductDetailsScreen;
