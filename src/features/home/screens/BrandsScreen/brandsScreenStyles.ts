import { spacing } from "@/constants";
import { HS } from "@/utils";
import { StyleSheet } from "react-native";

// How the row's gap is calculated (on the 375px design):
//   row width  = screen - side padding * 2  = 375 - 24 * 2  = 327
//   3 brands   = brand width * 3            = 90 * 3        = 270
//   space left = row width - 3 brands       = 327 - 270     = 57
//   gap        = space left / 2 gaps        = 57 / 2        = 28.5  -> round down to 28
// Everything scales with the screen, so it fits every phone.
// If the brand width or the number of columns changes, calculate the gap again.
const ROW_GAP = HS(28);

const styles = StyleSheet.create({
  row: {
    gap: ROW_GAP,
    marginBottom: spacing.space16.height,
  },
});

export default styles;
