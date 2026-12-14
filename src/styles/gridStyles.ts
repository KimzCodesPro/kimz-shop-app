import { CONTENT_PADDING_HORIZONTAL } from "@/components/ui/layout/ScreenLayout/constants";
import { spacing } from "@/constants";
import { Dimensions, StyleSheet } from "react-native";

// How the card's width is calculated (example on the 375px design):
//   row width = screen - side padding * 2            = 375 - 24 * 2       = 327
//   gaps      = COLUMNS - 1                          = 2 - 1              = 1
//   card      = (row width - SPACE * gaps) / COLUMNS = (327 - 16 * 1) / 2 = 155.5 -> round down to 155
// The code below does this with the real screen width, so it fits every phone.
const COLUMNS = 2;
const SPACE = spacing.space16.width;

// space left for a row inside ScreenLayout's side padding
const ROW_WIDTH =
  Dimensions.get("window").width - CONTENT_PADDING_HORIZONTAL * 2;

const CARD_WIDTH = Math.floor((ROW_WIDTH - SPACE) / COLUMNS);
console.log("CARD_WIDTH:", CARD_WIDTH);
// 2-column product grid, used with <FlatList numColumns={2}>.
const gridStyles = StyleSheet.create({
  // each row of 2 cards -> columnWrapperStyle
  row: {
    gap: SPACE,
    marginBottom: SPACE,
  },
  // each card -> style
  card: {
    width: CARD_WIDTH,
  },
});

export default gridStyles;
