import { spacing } from "@/constants";
import { StyleSheet } from "react-native";

// Everything scales with the screen, so 48% fits every phone.
// If SPACE or the number of columns changes, calculate maxWidth again.
const SPACE = spacing.space16.width;

// 2-column product grid, used with <FlatList numColumns={2}>.
const gridStyles = StyleSheet.create({
  // each row of 2 cards -> columnWrapperStyle
  row: {
    gap: SPACE,
    marginBottom: SPACE,
  },
  // each card -> style
  card: {
    flex: 1,
    // keeps a card that is alone in the last row at half width
    // How the card's maxWidth is calculated (on the 375px design):
    //   row width = screen - side padding * 2     = 375 - 24 * 2   = 327
    //   card      = (row width - SPACE) / 2       = (327 - 16) / 2 = 155.5
    //   card %    = card / row width * 100        = 47.6%  -> round up to 48%
    maxWidth: "48%",
  },
});

export default gridStyles;
