import Icon from "@/components/icons";
import { View } from "react-native";
import { CheckBoxProps } from "./CheckBox.types";
import useCheckBoxStyles from "./useCheckBoxStyles";

// Presentational only — like Radio and Switch, the row that holds the box owns
// the press target and the a11y role.
const CheckBox = ({ isChecked, disabled, style }: CheckBoxProps) => {
  const { styles, colors } = useCheckBoxStyles(isChecked, disabled);

  return (
    <View style={[styles.container, style]}>
      {isChecked && (
        <View style={styles.indicator}>
          <Icon
            name="check"
            size="sm"
            strokeWidth={2}
            color={colors.foreground.contrast}
          />
        </View>
      )}
    </View>
  );
};

export default CheckBox;
