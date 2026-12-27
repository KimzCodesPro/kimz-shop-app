import Icon from "@/components/icons";
import { StatusPill } from "@/components/ui/feedback";
import { Typography } from "@/components/ui/typography";
import useTranslation from "@/hooks/useTranslation";
import { View } from "react-native";
import { TRACKING_STAGE_LABEL } from "./TrackingTimeline.constants";
import { TrackingTimelineProps } from "./TrackingTimeline.types";
import useTrackingTimelineStyles from "./useTrackingTimelineStyles";

const TrackingTimeline = ({
  steps,
  activeStage,
  style,
}: TrackingTimelineProps) => {
  const { styles, colors } = useTrackingTimelineStyles();
  const { t } = useTranslation();
  const currentStageIndex = steps.findIndex(
    (step) => step.stage === activeStage,
  );
  //last stage delivered

  return (
    <View style={[styles.container, style]}>
      {steps.map((step, index) => {
        const isCurrentAndPrevStagePassed = index <= currentStageIndex;
        const isCurrentStage = activeStage === step.stage;
        const isLastStep = index === steps.length - 1;

        return (
          <View key={index} style={styles.stepContainer}>
            <View style={styles.stepStageStatus}>
              <View
                style={[
                  styles.stepStageStatusIndicatorDefault,
                  isCurrentAndPrevStagePassed && !isCurrentStage
                    ? styles.stepStageStatusIndicatorSuccess
                    : isCurrentStage && styles.stepStageStatusIndicatorCurrent,
                ]}
              >
                {isCurrentAndPrevStagePassed && !isCurrentStage && (
                  <Icon
                    name="check"
                    size="sm"
                    color={colors.background.base}
                    strokeWidth={2}
                  />
                )}
                {isCurrentStage && (
                  <View style={styles.stepStageStatusIndicatorCurrentInner} />
                )}
              </View>
              <View
                style={[
                  styles.stepStageStatusLine,
                  isCurrentAndPrevStagePassed &&
                    !isCurrentStage &&
                    styles.stepStageStatusLinePassed,
                  isLastStep && styles.stepStageStatusLineLast,
                ]}
              />
            </View>
            <View style={styles.stepStageInfo}>
              <View style={styles.stepStageInfoHeader}>
                <Typography
                  variant="smallBold"
                  color={
                    isCurrentAndPrevStagePassed
                      ? colors.foreground.primary
                      : colors.foreground.tertiary
                  }
                >
                  {t(TRACKING_STAGE_LABEL[step.stage])}
                </Typography>
                {isCurrentStage && (
                  <StatusPill
                    variant="filled"
                    label={t("orders_current")}
                    color="info"
                  />
                )}
              </View>

              <Typography
                variant="xsmallRegular"
                color={
                  isCurrentStage
                    ? colors.primary.base
                    : colors.foreground.tertiary
                }
              >
                {step.date}
                {step.time ? ` · ${step.time}` : ""}
                {step.location ? ` · ${step.location}` : ""}
              </Typography>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default TrackingTimeline;
