import Icon from "@/components/icons";
import { Typography } from "@/components/ui/typography";
import { ActivityIndicator, Pressable } from "react-native";
import { BUTTON_TYPOGRAPHY_VARIANT } from "./constants";
import { ButtonProps } from "./types";
import useStyles from "./useStyles";

const Button = ({
  title,
  onPress,
  icon,
  size = "lg",
  variant = "primary",
  disabled = false,
  loading = { indicator: false },
  style,
}: ButtonProps) => {
  const { indicator: isLoading, text: loadingText } = loading;

  const isDisabled = disabled || isLoading;

  const { styles, typographyColor } = useStyles(size, variant, isDisabled);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, style]}
      disabled={isDisabled}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={typographyColor} />
      ) : (
        icon && (
          <Icon name={icon} size="md" color={typographyColor} />
        )
      )}
      <Typography
        variant={BUTTON_TYPOGRAPHY_VARIANT[size]}
        color={typographyColor}
      >
        {(isLoading && loadingText) || title}
      </Typography>
    </Pressable>
  );
};

export default Button;
