import Icon from "@/components/icons";
import { View } from "react-native";
import { StatusHaloProps } from "./StatusHalo.types";
import useStatusHaloStyles from "./useStatusHaloStyles";

const StatusHalo = ({ variant = "info", icon, style }: StatusHaloProps) => {
  const { styles, colors } = useStatusHaloStyles(variant);

  return (
    <View style={[styles.halo, style]}>
      <View style={styles.inner}>
        <Icon
          name={icon}
          color={colors.foreground.contrast}
          size="2xl"
        />
      </View>
    </View>
  );
};

export default StatusHalo;
