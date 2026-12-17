import { View } from "react-native";
import DismissKeyboard from "../DismissKeyboard/DismissKeyboard";
import VerticalScrollView from "../VerticalScrollView/VerticalScrollView";
import { ScreenLayoutProps } from "./ScreenLayout.types";
import useScreenLayoutStyles from "./useScreenLayoutStyles";

const ScreenLayout = ({
  scrollable = false,
  renderTopBar,
  hasTabBar = false,
  hasTopBarGap = true,
  paddingSides = "both",
  contentContainerStyle,
  scrollProps,
  dismissKeyboardOnTap = false,
  children,
}: ScreenLayoutProps) => {
  const { styles } = useScreenLayoutStyles({
    hasTopBar: !!renderTopBar,
    hasTabBar,
    hasTopBarGap,
    paddingSides,
  });

  const topBar = renderTopBar?.();

  const ContentArea = dismissKeyboardOnTap ? DismissKeyboard : View;

  if (scrollable) {
    return (
      <View style={styles.scrollViewWrapper}>
        {topBar}
        <VerticalScrollView {...scrollProps}>
          <ContentArea style={[styles.scrollContent, contentContainerStyle]}>
            {children}
          </ContentArea>
        </VerticalScrollView>
      </View>
    );
  }

  return (
    <View style={styles.viewWrapper}>
      {topBar}
      <ContentArea style={[styles.viewContent, contentContainerStyle]}>
        {children}
      </ContentArea>
    </View>
  );
};

export default ScreenLayout;
