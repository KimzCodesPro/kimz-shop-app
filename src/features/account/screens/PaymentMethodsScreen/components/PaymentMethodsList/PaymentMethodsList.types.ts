import { StyleProp, ViewStyle } from "react-native";
import { CARD_TYPE_CONFIG } from "./PaymentMethodsList.constants";

export type CardType = keyof typeof CARD_TYPE_CONFIG;

type PaymentMethodItemInfo = {
  id: string;
  cardNumber: string;
  cardType: CardType;
  expiryDate: string;
  cardHolderName: string;
};

export type PaymentMethodsListProps = {
  items: readonly PaymentMethodItemInfo[];
  defaultPaymentMethodId: string;
  selectedPaymentMethodId: string | null;
  onPress: (id: string) => void;
  style?: StyleProp<ViewStyle>;
};
