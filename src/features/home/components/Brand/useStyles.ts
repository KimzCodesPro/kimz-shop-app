import { useTheme } from "@/hooks";
import radius from "@/constants/radius";
import spacing from "@/constants/spacing";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      width: HS(90),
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

export default useStyles;
