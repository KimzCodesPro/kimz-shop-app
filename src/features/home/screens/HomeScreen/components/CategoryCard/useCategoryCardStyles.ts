import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { VS } from "@/utils";
import { StyleSheet } from "react-native";

const useCategoryCardStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      height: VS(100),
      flexDirection: "row",
      borderRadius: radius.lg,
      overflow: "hidden",
      backgroundColor: colors.background.surfaceRaised,
    },
    content: {
      width: "50%",
      alignSelf: "center",
      gap: spacing.space4.height,
      paddingHorizontal: spacing.space20.width,
    },
    img: {
      width: "50%",
      height: "100%",
    },
  });

  return { styles, colors };
};

export default useCategoryCardStyles;
