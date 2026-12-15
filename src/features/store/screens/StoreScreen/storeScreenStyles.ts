import { spacing } from "@/constants";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // store card + carousel + section title, scrolls with the list
  header: {
    gap: spacing.space24.height,
    marginBottom: spacing.space16.height,
  },
  // 2-column grid: FlashList gives each column half the row,
  // so 8 on the inner side of each card makes a 16 gap between them.
  // start/end so the gap follows the writing direction under RTL.
  cardStart: {
    marginBottom: spacing.space16.height,
    marginEnd: spacing.space8.width,
  },
  cardEnd: {
    marginBottom: spacing.space16.height,
    marginStart: spacing.space8.width,
  },
});

export default styles;
