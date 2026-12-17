import { ReactElement } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { PaginationDotType } from "./PaginationDot/PaginationDot.types";

type CarouselBaseProps<T> = {
  data: T[];
  height: number;
  renderItem: (item: T) => ReactElement;
  paginationDotType?: PaginationDotType;
  loop?: boolean;
  style?: StyleProp<ViewStyle>;
  // style for the pagination dots container, e.g. to overlay them on the slides
  indicatorContainerStyle?: StyleProp<ViewStyle>;
};

type CarouselPropsAutoplay =
  | { autoplay?: false; autoplayInterval?: never }
  | { autoplay: true; autoplayInterval?: number };

export type CarouselProps<T> = CarouselBaseProps<T> & CarouselPropsAutoplay;
