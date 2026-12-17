import Icon from "@/components/icons";
import { UserGreeting } from "@/components/ui/display";
import { Pressable, View } from "react-native";
import { HomeHeaderProps } from "./HomeHeader.types";
import useHomeHeaderStyles from "./useHomeHeaderStyles";

const HomeHeader = ({
  userName,
  meta,
  imgSrc,
  notificationsBeenRead,
  onUserPress,
  onFavoritePress,
  onNotificationPress,
  style,
}: HomeHeaderProps) => {
  const { styles, colors } = useHomeHeaderStyles();
  return (
    <View style={[styles.container, style]}>
      <Pressable onPress={onUserPress}>
        <UserGreeting
          size="sm"
          userName={userName}
          meta={meta}
          imgSrc={imgSrc}
        />
      </Pressable>
      <View style={styles.iconsContainer}>
        <Pressable onPress={onFavoritePress}>
          <Icon name="heart-filled" color={colors.foreground.primary} />
        </Pressable>
        <Pressable onPress={onNotificationPress}>
          {!notificationsBeenRead && (
            <View style={styles.notificationIndicator} />
          )}
          <Icon name="bell" color={colors.foreground.primary} />
        </Pressable>
      </View>
    </View>
  );
};

export default HomeHeader;
