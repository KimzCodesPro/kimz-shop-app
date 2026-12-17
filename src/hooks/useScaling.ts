import { useWindowDimensions } from "react-native";

// For future use. The app is locked to portrait, so use HS, VS and FS from
// @/utils. Switch to this hook only where the window can change size while the
// app is open (tablets, foldables, split screen).
//
// Same math as @/utils/scaling (see that file for when to use each one), but the
// values update with the window size. If you change the math, change both files.
//
// It's a hook, so call it inside a component or another hook:
//   const { HS, VS, FS } = useScaling();

// the designer's mockup size
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

const useScaling = () => {
  const { width, height } = useWindowDimensions();

  // shorter and longer side, so rotation doesn't break scaling
  const shortDimension = Math.min(width, height);
  const longDimension = Math.max(width, height);

  // horizontal: width, paddingHorizontal, icons, squares
  const HS = (size: number) =>
    Math.round((shortDimension / guidelineBaseWidth) * size);

  // vertical: height, paddingVertical, lineHeight
  const VS = (size: number) =>
    Math.round((longDimension / guidelineBaseHeight) * size);

  // fontSize only
  const FS = (size: number, factor = 0.5) =>
    Math.round(size + (HS(size) - size) * factor);

  return { HS, VS, FS };
};

export default useScaling;
