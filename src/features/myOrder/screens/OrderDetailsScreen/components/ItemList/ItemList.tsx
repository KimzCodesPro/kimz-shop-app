import { View } from "react-native";
import { ProductLineItemCard } from "@/components/ui/card";
import { ItemListProps } from "./ItemList.types";
import useItemListStyles from "./useItemListStyles";

const ItemList = ({ items }: ItemListProps) => {
  const { styles } = useItemListStyles();

  return (
    <View style={styles.container}>
      {items.map((item) => (
        <ProductLineItemCard key={item.id} item={item} />
      ))}
    </View>
  );
};

export default ItemList;
