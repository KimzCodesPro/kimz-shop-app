import { CardType } from "../PaymentMethodsList/PaymentMethodsList.types";

export type PaymentMethodDetailsProps = {
  cardType: CardType;
  cardNumber: string;
  expiryDate: string;
  cardHolderName: string;
  setAsDefaultHandler: () => void;
  deleteHandler: () => void;
};
