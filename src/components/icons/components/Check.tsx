import { HS, VS } from "@/utils";
import Svg, { Path } from "react-native-svg";
import { IconSvgProps } from "../Icon.types";

const Check = ({
  size = 24,
  color = "black",
  style,
  strokeWidth = 1.5,
}: IconSvgProps) => (
  <Svg
    width={HS(size)}
    height={VS(size)}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    <Path d="M5 12l5 5l10 -10" />
  </Svg>
);
export default Check;
