import { StyleProp, ViewStyle } from "react-native";

export type AvatarSize = "sm" | "md" | "lg";

type AvatarBaseProps = { imgSrc: string; style?: StyleProp<ViewStyle> };
type AvatarTypeProps =
  | { size?: "sm" | "md"; enableUploader?: never }
  | { size: "lg"; enableUploader?: boolean };

export type AvatarProps = AvatarTypeProps & AvatarBaseProps;
