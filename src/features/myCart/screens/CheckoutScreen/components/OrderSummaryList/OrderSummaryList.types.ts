export type OrderSummaryListProps = {
  items: {
    id: string;
    image: string;
    title: string;
    color: string;
    quantity: number;
    price: number;
  }[];
};
