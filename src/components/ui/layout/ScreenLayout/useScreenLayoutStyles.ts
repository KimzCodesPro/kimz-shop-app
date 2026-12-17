import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CONTENT_BOTTOM_GAP,
  SIDE_PADDING,
  TOP_BAR_GAP,
} from "./ScreenLayout.constants";
import { UseStylesArgs } from "./ScreenLayout.types";

const useScreenLayoutStyles = ({
  hasTopBar,
  hasTabBar,
  hasTopBarGap,
  paddingSides,
}: UseStylesArgs) => {
  const insets = useSafeAreaInsets();

  // A TopBar applies insets.top itself, so a headerless screen matches it by
  // adding only insets.top — the same offset a TopBar sits at. The tab bar
  // already consumes insets.bottom.
  const paddingTop = hasTopBar ? 0 : insets.top;
  const bottomInset = hasTabBar ? 0 : insets.bottom;
  const horizontalPadding = SIDE_PADDING[paddingSides];
  const gap = hasTopBarGap ? TOP_BAR_GAP : 0;
  // No backgroundColor here: RootLayout hands colors.background.base to
  // React Navigation's theme, which paints every screen for us.
  const styles = StyleSheet.create({
    // Fixed content can't overflow, so it needs nothing to breathe against —
    // only the inset that clears the home indicator. A screen that wants room
    // under a bottom-anchored CTA asks for it on the CTA itself.
    viewWrapper: {
      ...horizontalPadding,
      paddingTop,
      paddingBottom: bottomInset + CONTENT_BOTTOM_GAP,
      gap,
      flex: 1,
    },
    // Sits outside the scroll view, so it owns the hardware clearance — the
    // scroll view then stops above the homex indicator instead of drawing into
    // it, and only the design gap rides along with the content.
    //dont add CONTENT_BOTTOM_GAP we already added in verticalScrollView Component
    scrollViewWrapper: {
      ...horizontalPadding,
      paddingTop,
      paddingBottom: bottomInset,
      gap,
      flex: 1,
    },
    // Content area of the non-scrollable branch. flex: 1 so children still
    // fill the screen now that they sit one View deeper than the wrapper.
    viewContent: {
      flex: 1,
    },
    // Same role inside the scroll view, but flexGrow rather than flex: the
    // dismiss target has to fill the viewport when content is short and keep
    // growing past it when content is long. flex: 1 would cap it at the
    // viewport and there would be nothing left to scroll.
    scrollContent: {
      flexGrow: 1,
    },
  });

  return { styles };
};

export default useScreenLayoutStyles;
