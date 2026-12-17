import { Pressable, View } from "react-native";
import Typography from "../../typography/Typography/Typography";
import CardWrapper from "../CardWrapper/CardWrapper";
import {
  InfoCardLeadingProps,
  InfoCardProps,
  InfoCardTrailingProps,
} from "./InfoCard.types";
import useInfoCardStyles from "./useInfoCardStyles";

const InfoCardLeading = ({ title, description }: InfoCardLeadingProps) => {
  const { styles } = useInfoCardStyles();

  return (
    <View style={styles.leading}>
      <Typography variant="smallBold" style={styles.leadingTitle}>
        {title}
      </Typography>
      <Typography
        variant="xsmallRegular"
        style={styles.leadingDescription}
        numberOfLines={2}
      >
        {description}
      </Typography>
    </View>
  );
};

const InfoCardTrailing = ({ children }: InfoCardTrailingProps) => {
  const { styles } = useInfoCardStyles();
  return <View style={styles.trailing}>{children}</View>;
};

const InfoCard = ({ children, isSelected, onPress, style }: InfoCardProps) => {
  const { styles } = useInfoCardStyles(isSelected);

  return (
    <Pressable onPress={onPress}>
      <CardWrapper style={[styles.container, style]}>{children}</CardWrapper>
    </Pressable>
  );
};

InfoCard.Leading = InfoCardLeading;
InfoCard.Trailing = InfoCardTrailing;

export default InfoCard;
