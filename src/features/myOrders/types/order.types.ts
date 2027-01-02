export type OrderStatus = "onProgress" | "completed" | "cancelled";

export type OrderProduct = {
  id: string;
  title: string;
  imgSrc: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  products: readonly OrderProduct[];
  total: number;
  status: OrderStatus;
};
