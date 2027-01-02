import radius from "@/constants/radius";
import { useTheme } from "@/hooks";
import { HS } from "@/utils/scaling";
import { StyleSheet } from "react-native";
import { getFavoriteButtonColors } from "./FavoriteButton.helpers";

const useFavoriteButtonStyles = (isFavorite: boolean) => {
  const colors = useTheme();
  const buttonColors = getFavoriteButtonColors(colors, isFavorite);

  const styles = StyleSheet.create({
    container: {
      backgroundColor: buttonColors.background,
      height: HS(40),
      width: HS(40),
      borderRadius: radius.full,
      justifyContent: "center",
      alignItems: "center",
    },
  });

  return { styles, buttonColors };
};

export default useFavoriteButtonStyles;
