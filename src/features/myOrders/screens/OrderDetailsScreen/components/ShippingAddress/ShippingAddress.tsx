import { CardWrapper } from "@/components/ui/card";
import { ADDRESS_TYPE_CONFIG } from "@/components/ui/card/AddressCard/AddressCard.constants";
import { IconBadge } from "@/components/ui/display";
import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { ShippingAddressProps } from "./ShippingAddress.types";
import useShippingAddressStyles from "./useShippingAddressStyles";

const ShippingAddress = ({
  style,
  type,
  userName,
  address,
  phoneNumber,
}: ShippingAddressProps) => {
  const { styles, colors } = useShippingAddressStyles();
  const colorSchema = ADDRESS_TYPE_CONFIG[type].color;

  return (
    <CardWrapper style={[styles.container, style]}>
      <IconBadge icon="map-pin" variant={colorSchema} />
      <View style={styles.contentInfo}>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {userName}
        </Typography>
        <Typography
          variant="xsmallRegular"
          color={colors.foreground.tertiary}
          numberOfLines={2}
        >
          {address}
        </Typography>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {phoneNumber}
        </Typography>
      </View>
    </CardWrapper>
  );
};

export default ShippingAddress;
