import Icon from "@/components/icons";
import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import { Typography } from "../../typography";
import { ICON_SIZE } from "./TopBar.constants";
import { TopBarProps } from "./TopBar.types";
import useTopBarStyles from "./useTopBarStyles";

const TopBar = ({
  style,
  title,
  goBack,
  forceBack,
  actionBtn,
}: TopBarProps) => {
  const router = useRouter();
  const { styles, colors } = useTopBarStyles();

  const handleGoBack = () => {
    if (forceBack) {
      // go back down the stack to `forceBack` if it's there,
      // otherwise replace this screen with it (no duplicate screens)
      router.dismissTo(forceBack);
    } else {
      if (router.canGoBack()) {
        router.back();
      }
    }
  };

  return (
    <View style={styles.safeAreaView}>
      <View style={[styles.container, style]}>
        {goBack ? (
          <Pressable
            onPress={handleGoBack}
            style={[styles.slot, styles.backSlot]}
          >
            <Icon
              name="chevron-left"
              size={ICON_SIZE}
              color={colors.foreground.primary}
              flipOnRTL
            />
          </Pressable>
        ) : (
          <View style={styles.slot} />
        )}

        <Typography
          variant="mediumBold"
          color={colors.foreground.primary}
          textTransform="capitalize"
        >
          {title}
        </Typography>
        {actionBtn ? (
          <Pressable
            onPress={actionBtn.onPress}
            style={[styles.slot, styles.actionSlot]}
          >
            <Icon
              name={actionBtn.icon}
              size={ICON_SIZE}
              color={colors.foreground.primary}
              flipOnRTL={actionBtn.flipOnRTL}
            />
          </Pressable>
        ) : (
          <View style={styles.slot} />
        )}
      </View>
    </View>
  );
};

export default TopBar;
