// The one format for every price in the app: "$149.00".
export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`;

export const calculateDiscountPercentage = (
  price: number,
  discountPrice: number,
) => {
  return discountPrice
    ? `-${Math.round(((price - discountPrice) / price) * 100)}%`
    : "";
};
