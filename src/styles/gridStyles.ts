import { spacing } from "@/constants";
import { StyleSheet } from "react-native";
import { getColumnWidth } from "./grid";

// Styles for a grid, used with <FlatList numColumns={columns}> (2+ columns).
// Call it outside the component, so it runs once and not on every render.
const createGridStyles = (
  columns: number,
  gap: number = spacing.space16.width,
) =>
  StyleSheet.create({
    // each row -> columnWrapperStyle
    row: {
      gap,
      marginBottom: spacing.space16.height,
    },
    // each item in the row -> style
    item: {
      width: getColumnWidth(columns, gap),
    },
  });

// 2-column product grid, shared by the product screens.

export default createGridStyles;
