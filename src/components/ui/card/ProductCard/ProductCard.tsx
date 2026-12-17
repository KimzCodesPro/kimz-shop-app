import { productPlaceholder } from "@/assets/images";
import Icon from "@/components/icons";
import { useTranslation } from "@/hooks";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/toast/toastSlice";
import { Image } from "expo-image";
import { Pressable, View } from "react-native";
import { Typography } from "../../typography";
import { calculateDiscountPercentage, formatPrice } from "@/utils";
import { ProductCardProps } from "./ProductCard.types";
import useProductCardStyles from "./useProductCardStyles";

const ProductCard = ({
  productName,
  price,
  discountPrice,
  brand,
  imgSrc,
  isFavorite = true,
  onPress,
  imageHeight = "small",
  style,
}: ProductCardProps) => {
  const { styles, colors } = useProductCardStyles(imageHeight);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const handleToggleFavorite = () => {
    dispatch(
      showToast({
        type: isFavorite ? "info" : "success",
        title: t(isFavorite ? "favorite_removedTitle" : "favorite_addedTitle"),
        description: t(
          isFavorite ? "favorite_removedDesc" : "favorite_addedDesc",
        ),
      }),
    );
  };

  return (
    <Pressable onPress={onPress} style={[styles.container, style]}>
      <View style={styles.header}>
        <Image
          source={imgSrc}
          placeholder={productPlaceholder}
          placeholderContentFit="cover"
          contentFit="cover"
          style={styles.headerProductImage}
          transition={1000}
        />
        {discountPrice && (
          <View style={styles.headerDiscountBadge}>
            <Typography variant="xsmallBold" color={colors.foreground.contrast}>
              {calculateDiscountPercentage(price, discountPrice)}
            </Typography>
          </View>
        )}
        <Pressable
          onPress={handleToggleFavorite}
          style={styles.headerFavoriteButton}
        >
          <Icon
            size="md"
            name={isFavorite ? "heart-filled" : "heart"}
            color={isFavorite ? colors.danger.base : colors.foreground.tertiary}
          />
        </Pressable>
      </View>
      <View style={styles.info}>
        <Typography
          textTransform="capitalize"
          variant="smallBold"
          color={colors.foreground.primary}
          numberOfLines={1}
        >
          {productName}
        </Typography>
        <Typography
          textTransform="capitalize"
          variant="xsmallRegular"
          color={colors.foreground.tertiary}
          numberOfLines={1}
        >
          {brand}
        </Typography>
        <View style={styles.priceContainer}>
          <Typography
            textTransform="capitalize"
            variant="smallBold"
            color={colors.foreground.primary}
          >
            {formatPrice(discountPrice ? discountPrice : price)}
          </Typography>
          {discountPrice && (
            <Typography
              textDecorationLine="line-through"
              textTransform="capitalize"
              variant="xsmallRegular"
              color={colors.foreground.tertiary}
            >
              {formatPrice(price)}
            </Typography>
          )}
        </View>
      </View>
    </Pressable>
  );
};

export default ProductCard;
