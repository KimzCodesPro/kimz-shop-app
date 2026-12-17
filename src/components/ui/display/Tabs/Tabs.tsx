import { useState } from "react";
import { Pressable, View } from "react-native";
import { Gutter } from "../../layout";
import { Typography } from "../../typography";
import { TabsProps } from "./Tabs.types";
import useTabsStyles from "./useTabsStyles";

const Tabs = ({
  items,
  defaultTab,
  onTabChange,
  withGutter = false,
  style,
}: TabsProps) => {
  const defaultActiveTab = defaultTab;

  const { styles, colors } = useTabsStyles();
  const [activeTab, setActiveTab] = useState(defaultActiveTab);

  const handlePress = (tabPrefix: string) => {
    setActiveTab(tabPrefix);
    onTabChange?.(tabPrefix);
  };

  const activeItem = items.find((el) => el.tabPrefix === activeTab);

  return (
    <View style={[styles.container, style]}>
      <Gutter paddingSides={withGutter ? "both" : "none"}>
        <View style={styles.tabBar}>
          {items.map((item) => {
            const isActive = item.tabPrefix === activeTab;
            return (
              <Pressable
                key={item.tabPrefix}
                style={isActive ? [styles.tab, styles.activeTab] : styles.tab}
                onPress={() => handlePress(item.tabPrefix)}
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
                  {item.tabTitle}
                </Typography>
              </Pressable>
            );
          })}
        </View>
      </Gutter>

      <View style={styles.tabContent}>{activeItem?.tabContent}</View>
    </View>
  );
};

export default Tabs;
