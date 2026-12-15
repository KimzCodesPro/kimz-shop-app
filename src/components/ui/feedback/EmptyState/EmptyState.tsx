import { View } from "react-native";
import Button from "../../inputs/Button/Button";
import Typography from "../../typography/Typography/Typography";
import StatusHalo from "../StatusHalo/StatusHalo";

import { EMPTY_STATE_ICON } from "./constants";
import { EmptyStateProps } from "./types";
import useStyles from "./useStyles";

const EmptyState = ({
  type,
  title,
  description,
  variant = "secondary",
  actionBtn,
  style,
}: EmptyStateProps) => {
  const { styles, colors } = useStyles();

  return (
    <View style={[styles.container, style]}>
      <StatusHalo variant={variant} icon={EMPTY_STATE_ICON[type]} />
      <View style={styles.textContainer}>
        <Typography
          variant="largeBold"
          textAlign="center"
          color={colors.foreground.primary}
        >
          {title}
        </Typography>

        <Typography
          variant="smallRegular"
          textAlign="center"
          color={colors.foreground.tertiary}
        >
          {description}
        </Typography>
      </View>
      {actionBtn?.onPress && actionBtn.title && (
        <Button
          variant="primary"
          title={actionBtn.title}
          onPress={actionBtn.onPress}
        />
      )}
    </View>
  );
};

export default EmptyState;
