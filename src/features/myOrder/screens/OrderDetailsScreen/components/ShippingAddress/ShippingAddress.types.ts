import { AddressType } from "@/components/ui/card/AddressCard/AddressCard.types";
import { StyleProp, ViewStyle } from "react-native";

export type ShippingAddressProps = {
  style?: StyleProp<ViewStyle>;
  type: AddressType;
  userName: string;
  address: string;
  phoneNumber: string;
};
