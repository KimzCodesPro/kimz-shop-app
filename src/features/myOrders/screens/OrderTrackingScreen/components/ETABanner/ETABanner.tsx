import Icon from "@/components/icons";
import { CardWrapper } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { ETABannerProps } from "./ETABanner.types";
import useETABannerStyles from "./useETABannerStyles";

const ETABanner = ({ title, carrierName, trackingNumber }: ETABannerProps) => {
  const { styles, colors } = useETABannerStyles();
  const { t } = useTranslation();

  return (
    <CardWrapper style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon name="truck" color={colors.primary.pressed} />
      </View>

      <View style={styles.info}>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {title}
        </Typography>
        <Typography variant="xsmallRegular" color={colors.primary.pressed}>
          {carrierName}
        </Typography>
        <Typography variant="xsmallRegular" color={colors.primary.pressed}>
          {t("orders_trackingNumber")} {trackingNumber}
        </Typography>
      </View>
    </CardWrapper>
  );
};

export default ETABanner;
