import { CONTENT_PADDING_HORIZONTAL } from "@/components/ui/layout/ScreenLayout/constants";
import { spacing } from "@/constants";
import { Dimensions, StyleSheet } from "react-native";

// How the card's width is calculated (example on the 375px design):
//   row width = screen - side padding * 2  = 375 - 24 * 2   = 327
//   card      = (row width - SPACE) / 2    = (327 - 16) / 2 = 155.5 -> round down to 155
// The code below does this with the real screen width, so it fits every phone.
const SPACE = spacing.space16.width;

// space left for a row inside ScreenLayout's side padding
export const ROW_WIDTH =
  Dimensions.get("window").width - CONTENT_PADDING_HORIZONTAL * 2;

const CARD_WIDTH = Math.floor((ROW_WIDTH - SPACE) / 2);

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
