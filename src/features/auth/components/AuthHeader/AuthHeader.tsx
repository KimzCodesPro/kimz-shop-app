import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { AuthHeaderProps } from "./AuthHeader.types";
import useAuthHeaderStyles from "./useAuthHeaderStyles";

const AuthHeader = ({ title, subtitle }: AuthHeaderProps) => {
  const { styles, colors } = useAuthHeaderStyles();

  return (
    <View style={styles.header}>
      <Typography variant="largeBold" color={colors.foreground.primary}>
        {title}
      </Typography>
      <Typography variant="smallRegular" color={colors.foreground.secondary}>
        {subtitle}
      </Typography>
    </View>
  );
};

export default AuthHeader;
