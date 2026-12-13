import { spacing } from "@/constants";
import { StyleSheet } from "react-native";

// Space between the two columns, split half on each side of the middle.
// Padding (not margin) so a cell can also be given width: "50%" in a plain
// wrapping row without overflowing; inside FlashList it behaves the same.
const HALF_GUTTER = spacing.space16.width / 2;
const MARGIN_BOTTOM = spacing.space16.width;

const styles = StyleSheet.create({
  start: {
    marginBottom: MARGIN_BOTTOM,
    paddingEnd: HALF_GUTTER,
  },
  end: {
    marginBottom: MARGIN_BOTTOM,
    paddingStart: HALF_GUTTER,
  },
});

// Style for a cell in a 2-column grid, picked by its index.
// start/end so the gutter follows the writing direction under RTL.
export const gridItemStyle = (index: number) =>
  index % 2 === 0 ? styles.start : styles.end;
