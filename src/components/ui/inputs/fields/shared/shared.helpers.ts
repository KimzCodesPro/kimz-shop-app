import { ThemePalette } from "@/types";
import { FieldStatus } from "./shared.types";

// Built inside a function because the values come from the resolved theme,
// so they can only be read once useTheme has run.
export const getFieldColors = (colors: ThemePalette, status: FieldStatus) => {
  const palette = {
    borderColor: {
      default: colors.border.default,
      focused: colors.primary.base,
      filled: colors.primary.base,
      error: colors.danger.base,
    },
    iconColor: {
      default: colors.foreground.tertiary,
      focused: colors.primary.base,
      filled: colors.primary.base,
      error: colors.danger.base,
    },
  } as const;

  return {
    borderColor: palette.borderColor[status],
    iconColor: palette.iconColor[status],
  };
};

export const fieldCurrentStatus = (
  errorMessage: string | undefined,
  isFocused: boolean,
  value: string,
): FieldStatus => {
  return errorMessage
    ? "error"
    : isFocused
      ? "focused"
      : value
        ? "filled"
        : "default";
};
