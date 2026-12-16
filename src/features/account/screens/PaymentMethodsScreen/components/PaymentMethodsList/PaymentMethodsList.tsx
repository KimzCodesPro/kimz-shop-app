import { PaymentCard } from "@/components/ui/card";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { CARD_TYPE_CONFIG } from "./constants";
import { PaymentMethodsListProps } from "./types";

const PaymentMethodsList = ({
  items,
  defaultItemId,
  onPress,
  style,
}: PaymentMethodsListProps) => {
  const { t } = useTranslation();

  return (
    <View style={style}>
      {items.map((item) => {
        const { color, label } = CARD_TYPE_CONFIG[item.cardType];
        const isDefault = defaultItemId === item.id;

        return (
          <PaymentCard
            key={item.id}
            cardNumber={item.cardNumber}
            cardType={t(label)}
            expiryDate={item.expiryDate}
            variant={color}
            isDefault={isDefault}
            isSelected={isDefault}
            onPress={() => onPress(item.id)}
          />
        );
      })}
    </View>
  );
};

export default PaymentMethodsList;
