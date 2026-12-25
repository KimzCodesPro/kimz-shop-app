import { useTheme } from "@/hooks";
import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import styles from "./SectionHeader.styles";
import { SectionHeaderProps } from "./SectionHeader.types";

const SectionHeader = ({ title, isFirst }: SectionHeaderProps) => {
  const colors = useTheme();

  return (
    <View style={isFirst ? styles.Firstcontainer : styles.container}>
      <Typography variant="smallBold" color={colors.foreground.primary}>
        {title}
      </Typography>
    </View>
  );
};

export default SectionHeader;
