import { spacing } from "@/constants";
import { VS } from "@/utils/scaling";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  carouselContainer: {
    marginBottom: spacing.space24.height,
  },
  carouselImage: {
    width: "100%",
    height: "100%",
  },
  // dots sit on top of the images, 16 from the bottom
  carouselIndicator: {
    position: "absolute",
    bottom: spacing.space16.height,
    left: 0,
    right: 0,
  },
  // stock + discount badges sit on top of the images, top end corner
  badgesRow: {
    position: "absolute",
    top: spacing.space12.height,
    end: spacing.space12.width,
    start: spacing.space12.width,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.space8.width,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.space16.height,
  },
  colorSwitcherRow: {
    marginBottom: spacing.space16.height,
  },
  storeRow: {
    marginBottom: spacing.space16.height,
  },
  descriptionRow: {
    marginBottom: VS(140),
    // extra space to accommodate the sticky footer
  },
});

export default styles;
