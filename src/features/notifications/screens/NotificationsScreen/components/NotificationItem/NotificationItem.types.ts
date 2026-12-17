import { NOTIFICATION_ICON } from "./NotificationItem.constants";

export type NotificationItemProps = {
  type: keyof typeof NOTIFICATION_ICON;
  title: string;
  description: string;
  timeAgo: string;
};
