import { useTheme } from "@/hooks";
import { radius } from "@/constants";
import { HS } from "@/utils";
import { StyleSheet } from "react-native";
import { AVATAR_SIZE } from "./Avatar.constants";
import { AvatarSize } from "./Avatar.types";

const useAvatarStyles = (size: AvatarSize) => {
  const colors = useTheme();

  const currentSize = HS(AVATAR_SIZE[size]);

  const styles = StyleSheet.create({
    container: {
      alignSelf: "center",
    },
    img: {
      width: currentSize,
      height: currentSize,
      borderRadius: radius.full,
      overflow: "hidden",
    },
    uploaderRing: {
      position: "absolute",
      bottom: 0,
      end: 0,
      justifyContent: "center",
      alignItems: "center",
      width: HS(42),
      height: HS(42),
      borderRadius: radius.full,
      backgroundColor: colors.background.base,
    },
    uploader: {
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.primary.base,
      width: HS(36),
      height: HS(36),
      borderRadius: radius.full,
    },
  });

  return { styles, colors };
};

export default useAvatarStyles;
