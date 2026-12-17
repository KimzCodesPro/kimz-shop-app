import Icon from "@/components/icons/Icon";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import IconBadge from "../../display/IconBadge/IconBadge";
import StatusPill from "../../feedback/StatusPill/StatusPill";
import InfoCard from "../InfoCard/InfoCard";
import { ADDRESS_TYPE_CONFIG } from "./AddressCard.constants";
import { AddressCardProps } from "./AddressCard.types";
import useAddressCardStyles from "./useAddressCardStyles";

const AddressCard = ({
  city,
  address,
  type,
  isSelected,
  isDefault,
  onPress,
  style,
}: AddressCardProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useAddressCardStyles();
  const { color, icon, label } = ADDRESS_TYPE_CONFIG[type];

  return (
    <InfoCard onPress={onPress} style={style} isSelected={isSelected}>
      {isDefault && (
        <View style={styles.defaultIndicator}>
          <Icon
            name="check"
            color={colors.foreground.contrast}
            size="xs"
            strokeWidth={2}
          />
        </View>
      )}

      <InfoCard.Leading title={city} description={address} />
      <InfoCard.Trailing>
        <IconBadge icon="map-pin" variant={color} />
        <StatusPill icon={icon} label={t(label)} color={color} />
      </InfoCard.Trailing>
    </InfoCard>
  );
};

export default AddressCard;
