import { ImageStyle } from "expo-image";
import { StyleProp, ViewStyle } from "react-native";

export type BrandProps = {
  name: string;
  logo: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  // e.g. a different logo size, the default is 64
  logoStyle?: StyleProp<ImageStyle>;
};
