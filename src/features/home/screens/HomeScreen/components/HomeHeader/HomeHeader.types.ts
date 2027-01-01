import { UserGreetingProps } from "@/components/ui/display/UserGreeting/UserGreeting.types";

export type HomeHeaderProps = Omit<UserGreetingProps, "size"> & {
  notificationsBeenRead: boolean;
  onUserPress: () => void;
  onFavoritePress: () => void;
  onNotificationPress: () => void;
};
