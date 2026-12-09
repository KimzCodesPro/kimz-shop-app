---
name: new-component
description: Scaffold a new React Native component following this project's conventions (Name.tsx + types.ts + useStyles.ts, registered in the parent barrel index.ts). Use when the user runs /new-component <ComponentName> <parent-path>.
argument-hint: <ComponentName> <parent-path>
disable-model-invocation: true
---

# /new-component

Arguments: `$ARGUMENTS`

- First argument: component name (e.g. `PriceTag`). Convert it to PascalCase if it isn't already.
- Second argument: the **parent folder** the component goes into (e.g. `src/components/ui/card` or `src/features/home/screens/HomeScreen/components`). Accept it with or without a leading `./` or trailing `/`.

If either argument is missing, ask the user for it before doing anything.

## Steps

1. Resolve `<parent-path>/<ComponentName>/`. If that folder already exists, stop and tell the user — never overwrite.
2. If the parent folder doesn't exist, create it.
3. Create the three files below, replacing `ComponentName` with the real name.
4. Barrel export: if `<parent-path>/index.ts` exists, add
   `export { default as ComponentName } from "./ComponentName/ComponentName";`
   and keep the export lines sorted alphabetically. If no `index.ts` exists, create one with just that line.
5. Run `npx tsc --noEmit` (or check diagnostics) on the new files and fix any errors you introduced.
6. Report the created files as clickable links.

## File templates

### `ComponentName/types.ts`

```ts
import { StyleProp, ViewStyle } from "react-native";

export type ComponentNameProps = {
  style?: StyleProp<ViewStyle>;
};
```

### `ComponentName/useStyles.ts`

```ts
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const colors = useTheme();
  const styles = StyleSheet.create({
    container: {},
  });

  return { styles, colors };
};

export default useStyles;
```

### `ComponentName/ComponentName.tsx`

```tsx
import { View } from "react-native";
import { ComponentNameProps } from "./types";
import useStyles from "./useStyles";

const ComponentName = ({ style }: ComponentNameProps) => {
  const { styles } = useStyles();
  return <View style={[styles.container, style]} />;
};

export default ComponentName;
```

## Conventions to keep

- Arrow-function component with a **default export**; props type named `<ComponentName>Props` in `types.ts`.
- Styles live in a `useStyles` hook that reads the theme via `useTheme()` from `@/hooks` and returns `{ styles, colors }`.
- Use `@/` path aliases. For sizing use `HS`/`VS` from `@/utils`, and `spacing` / `radius` from `@/constants/*` — no hard-coded magic numbers once real styles are added.
- Root style key is `container`; always merge the optional `style` prop last.
- If the user describes what the component should do, flesh out props/JSX/styles accordingly instead of leaving the bare template.
