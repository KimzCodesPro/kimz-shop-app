import { StyleProp, ViewStyle } from "react-native";

export type ProductCardImageHeight = "small" | "large";

export type ProductCardProps = {
  productName: string;
  price: number;
  discountPrice?: number;
  brand: string;
  imgSrc: string;
  isFavorite: boolean;
  onPress: () => void;
  // small = 150 (default), large = 174
  imageHeight?: ProductCardImageHeight;
  style?: StyleProp<ViewStyle>;
};
