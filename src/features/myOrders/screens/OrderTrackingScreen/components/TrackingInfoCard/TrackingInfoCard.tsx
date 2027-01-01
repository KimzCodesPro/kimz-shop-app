import Icon from "@/components/icons";
import { CardWrapper } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { TrackingInfoCardProps } from "./TrackingInfoCard.types";
import useTrackingInfoCardStyles from "./useTrackingInfoCardStyles";

const TrackingInfoCard = ({ arrivingDate, carrierName, trackingNumber }: TrackingInfoCardProps) => {
  const { styles, colors } = useTrackingInfoCardStyles();
  const { t } = useTranslation();

  return (
    <CardWrapper style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon name="truck" color={colors.primary.pressed} />
      </View>

      <View style={styles.info}>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {t("orders_arriving")} {arrivingDate}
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

export default TrackingInfoCard;
