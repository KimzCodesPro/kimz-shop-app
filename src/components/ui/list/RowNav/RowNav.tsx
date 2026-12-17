import Icon from "@/components/icons";
import { Pressable, View } from "react-native";
import { Typography } from "../../typography";
import RowNavTrailing from "./RowNavTrailing";
import { RowNavProps } from "./RowNav.types";
import useRowNavStyles from "./useRowNavStyles";

const RowNav = ({
  variant = "default",
  title,
  icon,
  style,
  onPress,
  ...trailingProps
}: RowNavProps) => {
  const { styles, itemColor } = useRowNavStyles(variant);

  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <View style={styles.mainInfo}>
        <Icon name={icon} color={itemColor} />
        <Typography variant="smallBold" color={itemColor}>
          {title}
        </Typography>
      </View>
      <RowNavTrailing {...trailingProps} />
    </Pressable>
  );
};

export default RowNav;
