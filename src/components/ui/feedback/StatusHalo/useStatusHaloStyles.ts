import { radius } from "@/constants";
import { useTheme } from "@/hooks";
import { StatusVariant } from "@/types";
import { HS } from "@/utils";
import { StyleSheet } from "react-native";
import { getStatusHaloColors } from "./StatusHalo.helpers";

const useStatusHaloStyles = (variant: StatusVariant) => {
  const colors = useTheme();

  const colorVariant = getStatusHaloColors(colors, variant);

  const styles = StyleSheet.create({
    halo: {
      width: HS(130),
      height: HS(130),
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colorVariant.halo,
    },
    inner: {
      width: HS(90),
      height: HS(90),
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colorVariant.inner,
    },
  });
  return { styles, colors };
};

export default useStatusHaloStyles;
