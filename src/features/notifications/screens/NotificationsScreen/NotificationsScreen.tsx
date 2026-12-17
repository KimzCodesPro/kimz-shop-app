import { EmptyState } from "@/components/ui/feedback";
import { Divider, ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import {
  HAS_NOTIFICATIONS,
  NOTIFICATIONS_LIST,
} from "@/mockData/notifications";
import { FlashList } from "@shopify/flash-list";
import { NotificationItem } from "./components";

const NotificationsScreen = () => {
  const { t } = useTranslation();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("notification_title")} goBack />}
    >
      {!HAS_NOTIFICATIONS ? (
        <EmptyState
          type="notifications"
          variant="warning"
          title={t("notification_emptyTitle")}
          description={t("notification_emptyDesc")}
        />
      ) : (
        <FlashList
          data={NOTIFICATIONS_LIST}
          showsVerticalScrollIndicator={false}
          // the item's own vertical padding already spaces it from the line
          ItemSeparatorComponent={() => <Divider />}
          renderItem={({ item }) => (
            <NotificationItem
              type={item.type}
              title={item.title}
              description={item.description}
              timeAgo={t(item.timeAgo)}
            />
          )}
        />
      )}
    </ScreenLayout>
  );
};

export default NotificationsScreen;
