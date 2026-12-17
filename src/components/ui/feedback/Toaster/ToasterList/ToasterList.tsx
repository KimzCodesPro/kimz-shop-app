import { View } from "react-native";

import { useAppSelector } from "@/store/hooks";
import Toaster from "../Toaster";
import useToasterListStyles from "./useToasterListStyles";

const ToasterList = () => {
  const { styles } = useToasterListStyles();
  const toasts = useAppSelector((state) => state.toast.toasts);

  return (
    <View style={styles.container} pointerEvents="box-none">
      {toasts.map((toast) => (
        <Toaster
          key={toast.id}
          id={toast.id}
          type={toast.type}
          title={toast.title}
          description={toast.description}
          duration={toast.duration}
        />
      ))}
    </View>
  );
};

export default ToasterList;
