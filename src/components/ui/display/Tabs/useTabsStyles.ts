import { spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useTabsStyles = () => {
  const colors = useTheme();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    tabBar: {
      flexDirection: "row",
    },
    tab: {
      flex: 1,
      paddingVertical: spacing.space8.height,
      borderBottomWidth: 2,
      borderBottomColor: colors.background.base,
    },
    activeTab: {
      borderBottomColor: colors.primary.base,
    },
    tabContent: {
      flex: 1,
      marginTop: spacing.space24.height,
    },
  });

  return { styles, colors };
};

export default useTabsStyles;
