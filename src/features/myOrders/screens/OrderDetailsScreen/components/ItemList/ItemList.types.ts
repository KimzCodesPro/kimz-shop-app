type ItemInfo = {
  id: string;
  image: string;
  title: string;
  color: string;
  quantity: number;
  price: number;
};

export type ItemListProps = {
  items: ItemInfo[];
};
