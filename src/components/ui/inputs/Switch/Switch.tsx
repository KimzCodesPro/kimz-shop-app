import { View } from "react-native";
import { SwitchProps } from "./Switch.types";
import useSwitchStyles from "./useSwitchStyles";

// Presentational only — the group owns the press target and the a11y role, so
// the track never handles a gesture of its own.
const Switch = ({ enabled, style, disabled }: SwitchProps) => {
  const { styles } = useSwitchStyles(enabled, disabled);

  return (
    <View style={[styles.track, style]}>
      <View style={styles.indicator} />
    </View>
  );
};

export default Switch;
