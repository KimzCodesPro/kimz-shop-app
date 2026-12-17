---
name: new-component
description: Scaffold a new React Native component following this project's conventions (Name.tsx + Name.types.ts + Name.constants.ts + Name.helpers.ts + useNameStyles.ts or Name.styles.ts, registered in the parent barrel index.ts). Use when the user runs /new-component <ComponentName> <parent-path>.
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
3. Create the component, its types, constants and helpers files, and **one** styles file from the templates below, replacing `ComponentName` with the real name everywhere, including file names and the hook name. Pick the styles file by what the styles need:
   - `useComponentNameStyles.ts` (default): the styles use a hook, such as theme colors or fonts, or depend on props or state.
   - `ComponentName.styles.ts`: static styles only, with no hooks.
4. Barrel export: if `<parent-path>/index.ts` exists, add
   `export { default as ComponentName } from "./ComponentName/ComponentName";`
   and keep the export lines sorted alphabetically. If no `index.ts` exists, create one with just that line.
5. Run `npx tsc --noEmit` (or check diagnostics) on the new files and fix any errors you introduced.
6. Report the created files as clickable links.

## File templates

### `ComponentName/ComponentName.types.ts`

```ts
import { StyleProp, ViewStyle } from "react-native";

export type ComponentNameProps = {
  style?: StyleProp<ViewStyle>;
};
```

### `ComponentName/ComponentName.constants.ts`

```ts
// Constants for ComponentName.
export {};
```

### `ComponentName/ComponentName.helpers.ts`

```ts
// Helper functions for ComponentName.
export {};
```

`export {};` keeps an empty file a valid module. Replace it when you add the first real export.

### `ComponentName/useComponentNameStyles.ts` (default)

```ts
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useComponentNameStyles = () => {
  const colors = useTheme();
  const styles = StyleSheet.create({
    container: {},
  });

  return { styles, colors };
};

export default useComponentNameStyles;
```

### `ComponentName/ComponentName.styles.ts` (static styles only)

```ts
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {},
});

export default styles;
```

With this file, the component uses `import styles from "./ComponentName.styles";` and has no hook call.

### `ComponentName/ComponentName.tsx`

```tsx
import { View } from "react-native";
import { ComponentNameProps } from "./ComponentName.types";
import useComponentNameStyles from "./useComponentNameStyles";

const ComponentName = ({ style }: ComponentNameProps) => {
  const { styles } = useComponentNameStyles();
  return <View style={[styles.container, style]} />;
};

export default ComponentName;
```

## Conventions to keep

- Arrow-function component with a **default export**; props type named `<ComponentName>Props` in `<ComponentName>.types.ts`.
- Styles that need the theme live in a `use<ComponentName>Styles` hook that reads it via `useTheme()` from `@/hooks` and returns `{ styles, colors }`. A `use` prefix always means a hook; static styles go in `<ComponentName>.styles.ts`.
- Always create `<ComponentName>.constants.ts` and `<ComponentName>.helpers.ts`. Constants are `UPPER_SNAKE_CASE` named exports prefixed with the component name (`BUTTON_TYPOGRAPHY_VARIANT`); helpers are camelCase named exports (`getButtonColors`).
- Use `@/` path aliases. For sizing use `HS`/`VS` from `@/utils`, and `spacing` / `radius` from `@/constants/*` — no hard-coded magic numbers once real styles are added.
- Root style key is `container`; always merge the optional `style` prop last.
- If the user describes what the component should do, flesh out props/JSX/styles accordingly instead of leaving the bare template.
