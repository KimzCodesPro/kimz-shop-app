import { radius } from "@/constants";
import { useTheme } from "@/hooks";
import { HS, VS } from "@/utils/scaling";
import { StyleSheet } from "react-native";

const useAddressCardStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    defaultIndecator: {
      position: "absolute",
      top: VS(5),
      start: HS(5),
      width: HS(17),
      height: VS(17),
      backgroundColor: colors.primary.base,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
  });

  return { styles, colors };
};

export default useAddressCardStyles;
