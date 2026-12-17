import { spacing } from "@/constants";
import { StyleSheet } from "react-native";
import { ITEM_HORIZONTAL_SPACE } from "./Section.constants";
import { ItemHorizontalSpace } from "./Section.types";

const useSectionStyles = (itemHorizontalSpace?: ItemHorizontalSpace) => {
  return StyleSheet.create({
    container: {
      gap: spacing.space16.height,
    },
    content: {
      gap: ITEM_HORIZONTAL_SPACE[itemHorizontalSpace || "small"],
      paddingEnd: spacing.space16.width,
    },
  });
};

export default useSectionStyles;
