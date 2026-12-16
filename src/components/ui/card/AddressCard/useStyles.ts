import { radius } from "@/constants";
import { useTheme } from "@/hooks";
import { HS } from "@/utils/scaling";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    defaultIndecator: {
      position: "absolute",
      top: 8,
      left: 8,
      width: HS(10),
      height: HS(10),
      backgroundColor: colors.primary.base,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
  });

  return { styles };
};

export default useStyles;
