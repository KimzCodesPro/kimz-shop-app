import { spacing } from "@/constants";
import { ROW_WIDTH } from "@/styles";
import { HS } from "@/utils";
import { StyleSheet } from "react-native";

// Each column is 90 wide, and the gap takes the space that is left.
// How the gap is calculated (example on the 375px design):
//   row width    = screen - side padding * 2  = 375 - 24 * 2  = 327
//   brands width = brand width * columns      = 90 * 3        = 270
//   space left   = row width - brands width   = 327 - 270     = 57
//   gaps count   = columns - 1                = 3 - 1         = 2
//   row gap      = space left / gaps count    = 57 / 2        = 28.5 -> round down to 28
// The code below does this with the real screen width, so it fits every phone.
export const COLUMNS = 3;
const BRAND_WIDTH = HS(90);
const BRANDS_WIDTH = BRAND_WIDTH * COLUMNS;
const SPACE_LEFT = ROW_WIDTH - BRANDS_WIDTH;
const GAPS_COUNT = COLUMNS - 1;
const ROW_GAP = Math.floor(SPACE_LEFT / GAPS_COUNT);

const styles = StyleSheet.create({
  // each row of 3 brands -> columnWrapperStyle
  row: {
    gap: ROW_GAP,
    marginBottom: spacing.space16.height,
  },
  // each brand -> style
  brand: {
    width: BRAND_WIDTH,
  },
  // the logo fills the brand's width, so there is no empty space beside it
  logo: {
    width: BRAND_WIDTH,
    height: BRAND_WIDTH,
  },
});

export default styles;
