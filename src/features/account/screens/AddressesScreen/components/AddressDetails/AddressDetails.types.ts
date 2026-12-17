import { AddressType } from "@/components/ui/card/AddressCard/AddressCard.types";

export type AddressDetailsProps = {
  type: AddressType;
  governorate: string;
  streetName: string;
  buildingNum: string;
  city: string;
  floorNum: string;
  landMark: string;
  setAsDefaultHandler: () => void;
  editHandler: () => void;
  deleteHandler: () => void;
};
