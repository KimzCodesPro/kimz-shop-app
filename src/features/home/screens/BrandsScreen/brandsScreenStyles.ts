import { spacing } from "@/constants";
import { getRowGap, HS } from "@/utils";
import { StyleSheet } from "react-native";

export const COLUMNS = 3;
const COLUMN_WIDTH = HS(90);
const ROW_GAP = getRowGap(COLUMNS, COLUMN_WIDTH);
const styles = StyleSheet.create({
  // each row of 3 brands -> columnWrapperStyle
  row: {
    gap: ROW_GAP,
    marginBottom: spacing.space16.height,
  },
  // each brand -> style
  brand: {
    backgroundColor: "red",
    width: COLUMN_WIDTH,
  },
});

export default styles;
