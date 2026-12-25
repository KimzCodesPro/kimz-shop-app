# 01 - Component file naming

Renamed the generic files in every component and screen folder (`types.ts`, `useStyles.ts`, ...) so each file name includes its component's name.
Style files now show what they are: `useButtonStyles.ts` is a hook, `Button.styles.ts` is a plain `StyleSheet`.

## Prompt

Rename the files that belong to each component and screen in `src/components` and `src/features` so they carry the component's name.

Naming rules, using `Button` as the example:

| Old file | New file |
| --- | --- |
| `types.ts` | `Button.types.ts` |
| `constants.ts` | `Button.constants.ts` |
| `helpers.ts` | `Button.helpers.ts` |
| `useStyles.ts` (a hook) | `useButtonStyles.ts` |
| `buttonStyles.ts` (a plain `StyleSheet.create`, no hook) | `Button.styles.ts` |

- The name comes from the `.tsx` file in the same folder, with the same casing.
- Decide between the two style names by reading the file. If it defines a hook, use `useNameStyles.ts`. If it only exports static styles, use `Name.styles.ts`.
- Rename the hook itself to match its file: `useStyles` becomes `useButtonStyles`, in the hook file and everywhere it is called. Some hooks may be misspelled `useStyle`; fix those too.
- `src/components/icons` holds `Icon.tsx`, so its files become `Icon.types.ts` and `Icon.constants.ts`.
- A folder shared by several components uses the folder name: `shared.types.ts`, `shared.helpers.ts`. Keep `useSharedStyles.ts`.
- Do not rename screen logic hooks such as `useLoginScreen.ts`, `index.ts` files, or feature-level folders such as `src/features/myOrders/types/`.
- Do not create empty files for components that lack one of these files.

How to do it:

1. Check that `git status` is clean. If it is not, stop and tell me.
2. List every file to rename and check that no two end up with the same path.
3. Use `git mv` so history is kept.
4. Update every import in `src`, including `@/` alias imports, `../` imports and imports from `src/mockData`. Resolve each import to its real file. Do not use a blind text replace, because many folders contain a `types.ts`.
5. Change names and imports only. Do not change logic or styles.

When finished, run `npx tsc --noEmit` and `npm run lint`, and search for leftover old names. Do not commit. Report how many files were renamed of each kind, and anything you were unsure about.
