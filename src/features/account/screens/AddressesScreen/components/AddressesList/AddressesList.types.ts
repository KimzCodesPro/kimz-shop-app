import { AddressTypes } from "@/components/ui/card/AddressCard/AddressCard.types";

export type AddressItemInfo = {
  id: string;
  governorate: string;
  streetName: string;
  buildingNum: string;
  city: string;
  floorNum: string;
  landMark: string;
  type: AddressTypes;
};

export type AddressListProps = {
  items: AddressItemInfo[];
  selectedAddressId: string | null;
  defaultAddressId: string;
  onPress: (id: string) => void;
};
