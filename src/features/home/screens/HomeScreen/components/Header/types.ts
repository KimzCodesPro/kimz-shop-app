import { UserGreetingProps } from "@/components/ui/display/UserGreeting/types";
import { StyleProp, ViewStyle } from "react-native";

export type HeaderProps = Omit<UserGreetingProps, "size"> & {
  unReadNotifications: boolean;
  onUserPress: () => void;
  onFavoritePress: () => void;
  onNotificationPress: () => void;
  style?: StyleProp<ViewStyle>;
};
