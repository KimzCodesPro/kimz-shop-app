import { categoryPlaceholder } from "@/assets/images";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { Image } from "expo-image";
import { Pressable, View } from "react-native";
import { CategoryCardProps } from "./types";
import useStyles from "./useStyles";

const CategoryCard = ({
  categoryName,
  productsCount,
  imgSrc,
  onPress,
  style,
}: CategoryCardProps) => {
  const { styles, colors } = useStyles();
  const { t } = useTranslation();

  return (
    <Pressable onPress={onPress} style={[styles.container, style]}>
      <View style={styles.content}>
        <Typography
          textTransform="capitalize"
          variant="normalBold"
          color={colors.foreground.primary}
          numberOfLines={2}
        >
          {categoryName}
        </Typography>
        <Typography variant="xsmallRegular" color={colors.foreground.primary}>
          {t("home_categoryProductCount", { count: productsCount })}
        </Typography>
      </View>
      <Image
        placeholder={categoryPlaceholder}
        placeholderContentFit="cover"
        contentFit="cover"
        source={imgSrc}
        style={styles.img}
      />
    </Pressable>
  );
};

export default CategoryCard;
