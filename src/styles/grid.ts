import { CONTENT_PADDING_HORIZONTAL } from "@/components/ui/layout/ScreenLayout/constants";
import { Dimensions } from "react-native";

// space left for a row inside ScreenLayout's side padding
const ROW_WIDTH =
  Dimensions.get("window").width - CONTENT_PADDING_HORIZONTAL * 2;

// Width of each column, so the columns and the gaps between them fill the row.
// Example on the 375px design, getColumnWidth(3, 16):
//   row width    = screen - side padding * 2          = 375 - 24 * 2   = 327
//   gaps width   = gap * (columns - 1)                = 16 * 2         = 32
//   column width = (row width - gaps width) / columns = (327 - 32) / 3 = 98.3 -> round down to 98
export const getColumnWidth = (columns: number, gap: number) => {
  const gapsWidth = gap * (columns - 1);

  return Math.floor((ROW_WIDTH - gapsWidth) / columns);
};
