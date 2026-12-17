import Icon from "@/components/icons";
import { View } from "react-native";
import Typography from "../../typography/Typography/Typography";

import { StatusBillProps } from "./StatusBill.types";
import useStatusBillStyles from "./useStatusBillStyles";

const StatusBill = ({
  style,
  icon,
  variant = "filled",
  label,
  color,
}: StatusBillProps) => {
  const { styles, typographyColor } = useStatusBillStyles(color, variant);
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

export default StatusBill;
