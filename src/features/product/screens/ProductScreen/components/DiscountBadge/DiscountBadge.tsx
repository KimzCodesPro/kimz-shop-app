import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { DiscountBadgeProps } from "./types";
import useStyles from "./useStyles";

const DiscountBadge = ({ discountPercentage, style }: DiscountBadgeProps) => {
  const { styles, colors } = useStyles();

  // no discount -> no badge
  if (!discountPercentage) return null;

  return (
    <View style={[styles.container, style]}>
      <Typography variant="xsmallBold" color={colors.foreground.contrast}>
        {discountPercentage}
      </Typography>
    </View>
  );
};

export default DiscountBadge;
