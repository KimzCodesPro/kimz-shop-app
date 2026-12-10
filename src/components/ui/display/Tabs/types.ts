import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

type TabItem = {
  tabPrefix: string;
  tabTitle: string;
  tabContent: ReactNode;
};

export type TabsProps = {
  items: TabItem[];
  defaultTab: string;
  onTabChange?: (tabPrefix: string) => void;
  // Adds side padding to the tab bar. Off by default, since most screens already
  // supply the gutter; turn it on where the screen is edge to edge (e.g. Home).
  withGutter?: boolean;
  style?: StyleProp<ViewStyle>;
};
