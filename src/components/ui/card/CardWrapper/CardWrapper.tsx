import { View } from "react-native";
import { CardWrapperProps } from "./CardWrapper.types";
import useCardWrapperStyles from "./useCardWrapperStyles";

const CardWrapper = ({ children, style }: CardWrapperProps) => {
  const { styles } = useCardWrapperStyles();

  return <View style={[styles.container, style]}>{children}</View>;
};

export default CardWrapper;
