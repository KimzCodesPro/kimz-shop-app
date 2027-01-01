type TrackingStage = "orderPlaced" | "shipped" | "inTransit" | "delivered";

type TrackingStep = {
  stage: TrackingStage;
  date: string;
  time?: string;
  location?: string;
};

export type TrackingTimelineProps = {
  steps: readonly TrackingStep[];
  activeStage: TrackingStage;
};
