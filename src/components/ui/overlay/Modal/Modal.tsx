import Icon from "@/components/icons";
import { Typography } from "@/components/ui/typography";
import { Pressable, Modal as RNModal, View } from "react-native";
import { ModalProps } from "./Modal.types";
import useModalStyles from "./useModalStyles";

const Modal = ({
  title,
  description,
  closeModal,
  visible = false,
  children,
}: ModalProps) => {
  const { styles, colors } = useModalStyles();
  if (!visible) return null;
  return (
    <RNModal visible={visible} animationType="fade" transparent={true}>
      <View style={styles.backDrop}>
        <View style={styles.content}>
          {closeModal && (
            <Pressable style={styles.contentCloseBTN} onPress={closeModal}>
              <Icon
                name="close"
                size="md"
                color={colors.foreground.primary}
              />
            </Pressable>
          )}
          <View style={styles.contentHeader}>
            <Typography
              variant="mediumBold"
              color={colors.foreground.primary}
              style={styles.contentTitle}
            >
              {title}
            </Typography>

            {description && (
              <Typography
                variant="smallRegular"
                color={colors.foreground.secondary}
                style={styles.contentDescription}
              >
                {description}
              </Typography>
            )}
          </View>
          <View style={styles.contentChildren}>{children}</View>
        </View>
      </View>
    </RNModal>
  );
};

export default Modal;
