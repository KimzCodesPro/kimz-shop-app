# 04 - Naming rules in AGENTS.md

Wrote the project's file and type naming rules into `AGENTS.md`.
Claude loads that file in every session, so new code follows the same conventions without being told.

## Prompt

Add the naming rules below to `AGENTS.md` in the project root. Keep everything already in the file. If some of these rules are already there, add only what is missing. Check that `CLAUDE.md` loads the file with `@AGENTS.md`, and add that line if it does not.

**Section "File naming"**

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

**Section "Type naming"**

- Start a type with the name of the component or thing it belongs to: `ButtonSize`, `FieldStatus`, not `SizeType` or `StatusType`.
- Use the `Type` ending only when it means "which kind": `ToastType`, `AddressType`. Leave it off sizes, variants and statuses: `ButtonSize`, not `ButtonSizeType`.
- Use a singular name for a type that holds one value: `AddressType`, not `AddressTypes`.
- Give components and exported types unique names across features: `CartPriceInfo` and `CheckoutPriceInfo`, not two `PriceInfo`.

Do not commit. Show me the final file.
