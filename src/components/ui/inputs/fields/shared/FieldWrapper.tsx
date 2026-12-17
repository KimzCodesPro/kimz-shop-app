import Icon from "@/components/icons";
import { View } from "react-native";
import FieldErrorMessage from "./FieldErrorMessage";
import FieldLabel from "./FieldLabel";
import { FieldWrapperProps } from "./shared.types";
import useSharedStyles from "./useSharedStyles";

const FieldWrapper = ({
  label,
  fieldIconName,
  errorMessage,
  children,
  currentStatus,
  style,
}: FieldWrapperProps) => {
  const { styles, iconColor } = useSharedStyles(currentStatus);

  return (
    <View style={[styles.container, style]}>
      <FieldLabel label={label} />
      <View style={styles.fieldWrapper}>
        <Icon name={fieldIconName} size="md" color={iconColor} />
        {children}
      </View>
      <FieldErrorMessage errorMessage={errorMessage} />
    </View>
  );
};

export default FieldWrapper;
