# 03 - new-component skill

Updated the `/new-component` skill so it creates files with the new names, such as `Name.types.ts` and `useNameStyles.ts`.
It now also creates constants and helpers files, and picks a style hook or a static styles file depending on the component.

## Prompt

Update the skill at `.claude/skills/new-component/SKILL.md`, which scaffolds a React Native component from a name and a parent folder. If it already does everything below, change nothing and say so.

For a component called `PriceTag`, it must create:

- `PriceTag.tsx`: an arrow-function component with a default export
- `PriceTag.types.ts`: exports `PriceTagProps`, with an optional `style?: StyleProp<ViewStyle>`
- `PriceTag.constants.ts`: a short comment and `export {};`
- `PriceTag.helpers.ts`: a short comment and `export {};`
- One styles file:
  - `usePriceTagStyles.ts` by default: a hook of the same name that reads `useTheme()` from `@/hooks` and returns `{ styles, colors }`
  - `PriceTag.styles.ts` only when the styles are static and need no hook: a default-exported `StyleSheet.create`

Also make the skill say that:

- `export {};` keeps an empty file a valid module, and is replaced by the first real export.
- Constants are `UPPER_SNAKE_CASE` and start with the component name (`PRICE_TAG_SIZES`). Helpers are camelCase (`getPriceTagColors`).
- A `use` prefix always means a hook.

Update the skill's description, steps, templates and conventions so they all agree. Keep its other behavior: never overwrite an existing folder, add the component to the parent `index.ts` in alphabetical order, and run the type check at the end.

When finished, search the skill for leftover `useStyles`, `./types` or `types.ts` references that use the old names. Do not commit. Show me the final file list the skill creates.
