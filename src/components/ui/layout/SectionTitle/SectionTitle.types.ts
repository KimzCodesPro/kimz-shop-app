import { StyleProp, ViewStyle } from "react-native";

export type SectionTitleProps = {
  size?: "lg" | "sm";
  title: string;
  actionBtn?: {
    text: string;
    onPress: () => void;
  };
  style?: StyleProp<ViewStyle>;
};
