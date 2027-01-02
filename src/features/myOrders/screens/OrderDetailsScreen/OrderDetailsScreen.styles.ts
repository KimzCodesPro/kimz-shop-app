import { spacing } from "@/constants";
import { VS } from "@/utils/scaling";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  cancelModalContent: {
    gap: spacing.space12.height,
  },
  content: {
    paddingBottom: VS(85),
  },
  gutter: { marginTop: spacing.space24.height },
  sectionTitle: {
    marginBottom: spacing.space12.height,
  },
});

export default styles;
