import { AddressType } from "@/components/ui/card/AddressCard/AddressCard.types";

export type ShippingAddressProps = {
  type: AddressType;
  userName: string;
  address: string;
  phoneNumber: string;
};
