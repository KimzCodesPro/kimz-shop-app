import { PaymentCard } from "@/components/ui/card";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { CARD_TYPE_CONFIG } from "./PaymentMethodsList.constants";
import { PaymentMethodsListProps } from "./PaymentMethodsList.types";

const PaymentMethodsList = ({
  items,
  defaultPaymentMethodId,
  selectedPaymentMethodId,
  onPress,
  style,
}: PaymentMethodsListProps) => {
  const { t } = useTranslation();

  return (
    <View style={style}>
      {items.map((item) => {
        const { color, label } = CARD_TYPE_CONFIG[item.cardType];
        const isDefault = defaultPaymentMethodId === item.id;
        const isSelected = selectedPaymentMethodId === item.id;

        return (
          <PaymentCard
            key={item.id}
            cardNumber={item.cardNumber}
            cardType={t(label)}
            expiryDate={item.expiryDate}
            variant={color}
            isDefault={isDefault}
            isSelected={isSelected}
            onPress={() => onPress(item.id)}
          />
        );
      })}
    </View>
  );
};

export default PaymentMethodsList;
