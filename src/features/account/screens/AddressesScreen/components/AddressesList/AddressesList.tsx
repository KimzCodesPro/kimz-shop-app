import { AddressCard } from "@/components/ui/card";
import styles from "../../AddressesScreen.styles";
import { AddressListProps } from "./AddressesList.types";

const AddressesList = ({
  items,
  defaultAddressId,
  selectedAddressId,
  onPress,
}: AddressListProps) => {
  return items.map((item) => {
    const isDefault = defaultAddressId === item.id;
    const isSelected = selectedAddressId === item.id;

    return (
      <AddressCard
        key={item.id}
        city={item.governorate}
        address={`${item.buildingNum} ${item.streetName}, ${item.city}`}
        type={item.type}
        style={styles.list}
        isDefault={isDefault}
        isSelected={isSelected}
        onPress={() => onPress(item.id)}
      />
    );
  });
};

export default AddressesList;
