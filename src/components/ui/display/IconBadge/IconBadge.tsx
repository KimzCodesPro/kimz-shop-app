import Icon from "@/components/icons";
import { View } from "react-native";
import { IconBadgeProps } from "./IconBadge.types";
import useIconBadgeStyles from "./useIconBadgeStyles";

const IconBadge = ({ icon, variant = "info", style }: IconBadgeProps) => {
  const { styles, iconColor } = useIconBadgeStyles(variant);

  return (
    <View style={[styles.container, style]}>
      <Icon name={icon} color={iconColor} strokeWidth={2} />
    </View>
  );
};

export default IconBadge;
