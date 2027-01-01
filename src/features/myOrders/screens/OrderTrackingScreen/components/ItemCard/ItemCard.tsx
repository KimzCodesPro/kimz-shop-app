import { Typography } from "@/components/ui/typography";
import { CardWrapper } from "@/components/ui/card";
import { useTranslation } from "@/hooks";
import { Image } from "expo-image";
import { View } from "react-native";
import type { ItemCardProps } from "./ItemCard.types";
import useItemCardStyles from "./useItemCardStyles";

const ItemCard = ({ image, title, brand, trackingNumber }: ItemCardProps) => {
  const { styles, colors } = useItemCardStyles();
  const { t } = useTranslation();

  return (
    <CardWrapper style={styles.container}>
      <Image source={image} style={styles.image} />

      <View style={styles.info}>
        <Typography
          variant="smallBold"
          textTransform="capitalize"
          color={colors.foreground.primary}
        >
          {title}
        </Typography>
        <Typography
          variant="xsmallRegular"
          textTransform="capitalize"
          color={colors.foreground.tertiary}
        >
          {brand}
        </Typography>
        <Typography
          variant="xsmallRegular"
          textTransform="capitalize"
          color={colors.foreground.tertiary}
        >
          {t("orders_trackingNumber")} {trackingNumber}
        </Typography>
      </View>
    </CardWrapper>
  );
};

export default ItemCard;
