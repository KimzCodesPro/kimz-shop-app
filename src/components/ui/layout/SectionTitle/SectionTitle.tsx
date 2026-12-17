import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { SectionTitleProps } from "./SectionTitle.types";
import useSectionTitleStyles from "./useSectionTitleStyles";

const SectionTitle = ({ title, actionBtn, style }: SectionTitleProps) => {
  const { styles, colors } = useSectionTitleStyles();

  return (
    <View style={[style, styles.container]}>
      <Typography variant="mediumBold" color={colors.foreground.primary}>
        {title}
      </Typography>
      {/* optional action, e.g. "See all" */}
      {actionBtn && (
        <Typography
          variant="smallBold"
          color={colors.primary.base}
          onPress={actionBtn.onPress}
        >
          {actionBtn.text}
        </Typography>
      )}
    </View>
  );
};

export default SectionTitle;
