import radius from "@/constants/radius";
import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const colors = useTheme();
  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: spacing.space20.height,
    },
    iconsContainer: {
      flexDirection: "row",
      gap: spacing.space12.width,
    },
    notifcationIndicator: {
      width: HS(6),
      height: VS(6),
      borderRadius: radius.full,
      backgroundColor: colors.danger.base,
      position: "absolute",
      top: 0,
      end: 0,
    },
  });

  return { styles, colors };
};

export default useStyles;
