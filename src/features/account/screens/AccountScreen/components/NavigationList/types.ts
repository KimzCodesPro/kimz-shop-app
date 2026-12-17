import { RowNavProps } from "@/components/ui/list/RowNav/RowNav.types";

export type PageNavigationSection = {
  title: string;
  rows: RowNavProps[];
};

export type PageNavigationList = {
  navigationList: PageNavigationSection[];
};
