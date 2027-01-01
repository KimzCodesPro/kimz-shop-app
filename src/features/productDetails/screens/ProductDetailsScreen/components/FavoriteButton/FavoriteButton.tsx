import Icon from "@/components/icons";
import { Pressable } from "react-native";
import { FavoriteButtonProps } from "./FavoriteButton.types";
import useFavoriteButtonStyles from "./useFavoriteButtonStyles";

const FavoriteButton = ({ isFavorite, onPress }: FavoriteButtonProps) => {
  const { styles, buttonColors } = useFavoriteButtonStyles(isFavorite);

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Icon
        name={isFavorite ? "heart-filled" : "heart"}
        size="md"
        color={buttonColors.icon}
      />
    </Pressable>
  );
};

export default FavoriteButton;
