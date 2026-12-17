import Icon from "@/components/icons";
import { View } from "react-native";
import { Typography } from "../../typography";
import { RowNavTrailingProps } from "./RowNav.types";
import useRowNavStyles from "./useRowNavStyles";

const RowNavTrailing = ({ trailing, trailingValue }: RowNavTrailingProps) => {
  const { styles, colors } = useRowNavStyles();
  if (trailing === "noChevron") return null;

  return (
    <View style={styles.trailingInfo}>
      {trailing === "chevronWithValue" && (
        <Typography
          variant="smallRegular"
          color={colors.foreground.tertiary}
          textTransform="capitalize"
        >
          {trailingValue}
        </Typography>
      )}
      <Icon
        name="chevron-right"
        color={colors.foreground.tertiary}
        flipOnRTL
      />
    </View>
  );
};

export default RowNavTrailing;
