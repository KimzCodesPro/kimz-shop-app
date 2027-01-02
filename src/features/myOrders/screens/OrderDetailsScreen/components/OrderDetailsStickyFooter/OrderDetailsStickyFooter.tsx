import { Button } from "@/components/ui/inputs";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { OrderDetailsStickyFooterProps } from "./OrderDetailsStickyFooter.types";
import useOrderDetailsStickyFooterStyles from "./useOrderDetailsStickyFooterStyles";

const OrderDetailsStickyFooter = ({
  onCancel,
  onTrack,
}: OrderDetailsStickyFooterProps) => {
  const { t } = useTranslation();
  const { styles } = useOrderDetailsStickyFooterStyles();

  return (
    <View style={styles.container}>
      <Button
        title={t("orders_detailsCancelButton")}
        variant="danger"
        onPress={onCancel}
        style={styles.cancelButton}
      />
      <Button
        title={t("orders_detailsTrackButton")}
        variant="primary"
        onPress={onTrack}
        style={styles.trackButton}
      />
    </View>
  );
};

export default OrderDetailsStickyFooter;
