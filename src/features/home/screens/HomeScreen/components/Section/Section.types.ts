import { SectionTitleProps } from "@/components/ui/layout/SectionTitle/SectionTitle.types";
import { ReactNode } from "react";

export type ItemHorizontalSpace = "small" | "large";

export type SectionProps<T> = Omit<SectionTitleProps, "style"> & {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  itemHorizontalSpace?: ItemHorizontalSpace;
};
