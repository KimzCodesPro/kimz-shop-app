import { avatarPlaceholder } from "@/assets/images";
import Icon from "@/components/icons";
import { Image } from "expo-image";
import { View } from "react-native";
import { AvatarProps } from "./Avatar.types";
import useAvatarStyles from "./useAvatarStyles";

const Avatar = ({
  size = "md",
  enableUploader,
  imgSrc,
  style,
}: AvatarProps) => {
  const { styles, colors } = useAvatarStyles(size);
  return (
    <View style={[styles.container, style]}>
      <Image
        style={styles.img}
        source={imgSrc}
        contentFit="fill"
        placeholder={avatarPlaceholder}
        placeholderContentFit="fill"
        transition={1000}
      />
      {enableUploader && size === "lg" && (
        <View style={styles.uploaderRing}>
          <View style={styles.uploader}>
            <Icon
              name="camera"
              size="md"
              color={colors.foreground.contrast}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default Avatar;
