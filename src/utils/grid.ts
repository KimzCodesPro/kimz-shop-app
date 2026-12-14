import { CONTENT_PADDING_HORIZONTAL } from "@/components/ui/layout/ScreenLayout/constants";
import { Dimensions } from "react-native";

// ScreenLayout's constants, spacing and radius import from @/utils/scaling and
// not @/utils, otherwise this file would create a circular import.

// space left for a row inside ScreenLayout's side padding
const ROW_WIDTH =
  Dimensions.get("window").width - CONTENT_PADDING_HORIZONTAL * 2;

// Gap between fixed-width columns, so they fill the whole row (2+ columns).
// Example on the 375px design, getRowGap(3, 90):
//   row width            = screen - side padding * 2              = 375 - 24 * 2 = 327
//   columns width        = column width * columns                 = 90 * 3       = 270
//   remaining space      = row width - columns width              = 327 - 270    = 57
//   column gutters count = columns - 1                            = 3 - 1        = 2
//   row gap              = remaining space / column gutters count = 57 / 2       = 28.5 -> round down to 28
export const getRowGap = (columns: number, columnWidth: number) => {
  const columnsWidth = columnWidth * columns;
  const remainingSpace = ROW_WIDTH - columnsWidth;
  const columnGuttersCount = columns - 1;

  return Math.floor(remainingSpace / columnGuttersCount);
};
