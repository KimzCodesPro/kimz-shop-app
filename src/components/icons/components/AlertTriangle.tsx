import { HS, VS } from "@/utils";
import Svg, { Path } from "react-native-svg";
import { IconSvgProps } from "../Icon.types";

function AlertTriangle({
  size = 24,
  color,
  style,
  strokeWidth = 1.5,
}: IconSvgProps) {
  return (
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
      <Path d="M12 9v4" />
      <Path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" />
      <Path d="M12 16h.01" />
    </Svg>
  );
}

export default AlertTriangle;
