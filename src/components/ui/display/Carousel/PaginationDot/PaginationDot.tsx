import { Pressable } from "react-native";
import { PaginationDotProps } from "./PaginationDot.types";
import usePaginationDotStyles from "./usePaginationDotStyles";

const PaginationDot = ({
  active,
  onPress,
  paginationDotType,
}: PaginationDotProps) => {
  const { styles } = usePaginationDotStyles(paginationDotType);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.dot, active && styles.activeDot]}
    />
  );
};

export default PaginationDot;
