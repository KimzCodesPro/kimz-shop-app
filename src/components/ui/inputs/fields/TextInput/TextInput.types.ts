import { IconName } from "@/components/icons";
import { TextInputProps as RNTextInputProps } from "react-native";
import { FieldProps } from "../shared/shared.types";

type TextInputTypePros =
  | { type?: "text"; icon: IconName; clearInput?: () => void }
  | { type: "password"; icon?: never; clearInput?: never };

// secureTextEntry is left out because type="password" controls it.
export type TextInputProps = Omit<
  RNTextInputProps,
  keyof FieldProps | "secureTextEntry"
> &
  TextInputTypePros &
  FieldProps;
