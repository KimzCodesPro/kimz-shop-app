import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { HS, VS } from "@/utils";
import { StyleSheet } from "react-native";

const useTrackingTimelineStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "column",
      paddingVertical: spacing.space16.height,
    },
    stepContainer: {
      height: VS(65),
      flexDirection: "row",
      gap: spacing.space16.width,
    },
    stepStageInfo: {
      gap: spacing.space4.height,
    },
    stepStageInfoHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.space8.width,
    },
    stepStageStatus: {
      width: HS(28),
      alignItems: "center",
    },
    stepStageStatusLine: {
      width: HS(2),
      height: "100%",
      backgroundColor: colors.border.default,
    },
    stepStageStatusLinePassed: {
      backgroundColor: colors.success.base,
    },
    stepStageStatusLineLast: {
      backgroundColor: "transparent",
    },
    stepStageStatusIndicatorDefault: {
      position: "absolute",
      zIndex: 1,
      width: HS(22),
      height: HS(22),
      borderRadius: radius.full,
      borderWidth: 2,
      borderColor: colors.border.default,
      backgroundColor: colors.background.base,
      alignItems: "center",
      justifyContent: "center",
    },
    stepStageStatusIndicatorSuccess: {
      borderColor: colors.success.base,
      backgroundColor: colors.success.base,
    },
    stepStageStatusIndicatorCurrent: {
      borderColor: colors.primary.base,
      backgroundColor: colors.primary.base,
      width: HS(28),
      height: HS(28),
      alignItems: "center",
      justifyContent: "center",
    },
    stepStageStatusIndicatorCurrentInner: {
      width: HS(10),
      height: HS(10),
      backgroundColor: colors.background.base,
      borderRadius: radius.full,
    },
  });

  return { styles, colors };
};

export default useTrackingTimelineStyles;
