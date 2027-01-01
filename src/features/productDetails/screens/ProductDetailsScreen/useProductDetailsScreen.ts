import { useTheme, useTranslation } from "@/hooks";
import {
  PRODUCT_COLORS,
  PRODUCT_IMAGES,
  PRODUCT_ORIGINAL_PRICE,
  PRODUCT_PRICE,
  PRODUCT_STORE,
} from "@/mockData/products";
import { calculateDiscountPercentage } from "@/utils";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

const useProductDetailsScreen = () => {
  const colors = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  // route params arrive as strings, e.g. { itemId: "1" }
  const { itemId } = useLocalSearchParams<{ itemId: string }>();
  const productId = +itemId;
  // first color is selected by default
  const [selectedColor, setSelectedColor] = useState(PRODUCT_COLORS[0].name);
  const [quantity, setQuantity] = useState(1);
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
    // TODO: follow / unfollow the store
  };

  const openStoreHandler = () => {
    router.push("/store");
  };

  const openCartHandler = () => {
    router.push({
      pathname: "/myCart",
      params: { productId },
    });
  };

  return {
    t,
    colors,
    productId,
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
    toggleFollowStoreHandler,
    openStoreHandler,
    openCartHandler,
  };
};

export default useProductDetailsScreen;
