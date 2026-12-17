import Icon from "@/components/icons";
import { View } from "react-native";
import Typography from "../../typography/Typography/Typography";

import { StatusPillProps } from "./StatusPill.types";
import useStatusPillStyles from "./useStatusPillStyles";

const StatusPill = ({
  style,
  icon,
  variant = "filled",
  label,
  color,
}: StatusPillProps) => {
  const { styles, typographyColor } = useStatusPillStyles(color, variant);
  return (
    <View style={[styles.container, style]}>
      {icon && <Icon name={icon} size="xs" color={typographyColor} />}
      <Typography
        variant="xsmallBold"
        color={typographyColor}
        textTransform="capitalize"
      >
        {label}
      </Typography>
    </View>
  );
};

export default StatusPill;
