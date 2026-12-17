# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

# File naming

Files that belong to a component live in its folder and carry its name, in the same casing:

| File | Contains |
| --- | --- |
| `Button.tsx` | The component |
| `Button.types.ts` | Types |
| `Button.constants.ts` | Constants |
| `Button.helpers.ts` | Helper functions |
| `Button.styles.ts` | Static styles only: a plain `StyleSheet.create`, no hooks |
| `useButtonStyles.ts` | A hook that returns styles (theme, fonts, props or state) |

- `/new-component` scaffolds the types, constants, helpers and one styles file. Existing components do not need empty files added.
- A `use` prefix always means a hook. Name the hook the same as its file: `useButtonStyles`, not `useStyles`.
- If static styles start needing a hook, rename `Button.styles.ts` to `useButtonStyles.ts`.
- In a folder shared by several components, use the folder's name: `shared.types.ts`, `useSharedStyles.ts`.
- Global types in `src/types` are named by topic: `theme.types.ts`. Import them from `@/types`.
