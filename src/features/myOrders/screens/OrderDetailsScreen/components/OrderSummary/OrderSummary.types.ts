type OrderSummaryData = {
  subtotal: number;
  shipping: number;
  total: number;
};

export type OrderSummaryProps = {
  summary: OrderSummaryData;
};
