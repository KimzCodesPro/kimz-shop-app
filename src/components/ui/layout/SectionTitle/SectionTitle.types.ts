import { StyleProp, ViewStyle } from "react-native";

export type SectionTitleProps = {
  title: string;
  actionBtn?: {
    text: string;
    onPress: () => void;
  };
  style?: StyleProp<ViewStyle>;
};
