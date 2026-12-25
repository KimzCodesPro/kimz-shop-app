import {
  CustomBottomTab,
  CustomBottomTabButton,
} from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";

export default function TabLayout() {
  const { t } = useTranslation();

  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <CustomBottomTab>
          <TabTrigger name="home" href="/" asChild>
            <CustomBottomTabButton
              icon="home"
              label={t("bottomTab_home")}
            />
          </TabTrigger>
          <TabTrigger name="myOrders" href="/myOrders" asChild>
            <CustomBottomTabButton
              icon="truck"
              label={t("bottomTab_myOrders")}
            />
          </TabTrigger>
          <TabTrigger name="myCart" href="/myCart" asChild>
            <CustomBottomTabButton
              icon="shopping-cart"
              label={t("bottomTab_myCart")}
              badge={10}
            />
          </TabTrigger>
          <TabTrigger name="account" href="/account" asChild>
            <CustomBottomTabButton
              icon="user"
              label={t("bottomTab_account")}
            />
          </TabTrigger>
        </CustomBottomTab>
      </TabList>
    </Tabs>
  );
}
