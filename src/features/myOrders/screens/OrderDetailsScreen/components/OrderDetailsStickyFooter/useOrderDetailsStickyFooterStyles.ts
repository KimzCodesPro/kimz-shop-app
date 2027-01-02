import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useOrderDetailsStickyFooterStyles = () => {
  const colors = useTheme();
  const styles = StyleSheet.create({
    // last block of the scroll content, after the order summary; ScreenLayout
    // already supplies the side and bottom padding
    container: {
      flexDirection: "row",
      gap: spacing.space12.width,
      borderTopWidth: 1,
      borderTopColor: colors.border.default,
      backgroundColor: colors.background.base,
      paddingTop: spacing.space12.height,
      paddingHorizontal: spacing.space24.width,
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
    },
    // the two buttons share the row, tracking takes the larger part
    cancelButton: {
      flex: 1,
    },
    trackButton: {
      flex: 1,
    },
  });

  return { styles, colors };
};

export default useOrderDetailsStickyFooterStyles;
