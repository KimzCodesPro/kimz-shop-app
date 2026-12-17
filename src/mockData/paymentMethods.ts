const paymentMethodsList = [
  {
    id: "1",
    cardNumber: "4242",
    cardType: "visa",
    expiryDate: "08/28",
    cardHolderName: "Kareem Nour",
  },
  {
    id: "2",
    cardNumber: "5555",
    cardType: "mastercard",
    expiryDate: "11/27",
    cardHolderName: "Kareem Nour",
  },
  {
    id: "3",
    cardNumber: "1881",
    cardType: "visa",
    expiryDate: "03/29",
    cardHolderName: "Kareem Nour",
  },
] as const;

export default paymentMethodsList;
