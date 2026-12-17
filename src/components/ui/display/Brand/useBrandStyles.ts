import radius from "@/constants/radius";
import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";

const useBrandStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      gap: spacing.space8.height,
      alignItems: "center",
    },
    logo: {
      width: HS(64),
      height: VS(64),
      borderRadius: radius.full,
    },
  });

  return { styles, colors };
};

export default useBrandStyles;
