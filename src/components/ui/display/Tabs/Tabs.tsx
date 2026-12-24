import { useState } from "react";
import { Pressable, View } from "react-native";
import { Gutter } from "../../layout";
import { Typography } from "../../typography";
import { TabsProps } from "./Tabs.types";
import useTabsStyles from "./useTabsStyles";

const Tabs = ({
  tabs,
  initialTab,
  onTabChange,
  withGutter = false,
  style,
}: TabsProps) => {
  const { styles, colors } = useTabsStyles();
  const [activeTab, setActiveTab] = useState(initialTab);

  const handlePress = (tabPrefix: string) => {
    setActiveTab(tabPrefix);
    onTabChange?.(tabPrefix);
  };

  const activeTabItem = tabs.find((tab) => tab.tabPrefix === activeTab);

  return (
    <View style={[styles.container, style]}>
      <Gutter paddingSides={withGutter ? "both" : "none"}>
        <View style={styles.tabBar}>
          {tabs.map((tab) => {
            const isActive = tab.tabPrefix === activeTab;
            return (
              <Pressable
                key={tab.tabPrefix}
                style={isActive ? [styles.tab, styles.activeTab] : styles.tab}
                onPress={() => handlePress(tab.tabPrefix)}
              >
                <Typography
                  textAlign="center"
                  variant="smallBold"
                  color={
                    isActive
                      ? colors.foreground.primary
                      : colors.foreground.tertiary
                  }
                >
                  {tab.tabTitle}
                </Typography>
              </Pressable>
            );
          })}
        </View>
      </Gutter>

      <View style={styles.tabContent}>{activeTabItem?.tabContent}</View>
    </View>
  );
};

export default Tabs;
