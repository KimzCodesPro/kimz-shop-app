import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { CurrentPillProps } from "./CurrentPill.types";
import useCurrentPillStyles from "./useCurrentPillStyles";

const CurrentPill = ({ label }: CurrentPillProps) => {
  const { styles, colors } = useCurrentPillStyles();

  return (
    <View style={styles.container}>
      <Typography variant="xsmallBold" color={colors.primary.pressed}>
        {label}
      </Typography>
    </View>
  );
};

export default CurrentPill;
