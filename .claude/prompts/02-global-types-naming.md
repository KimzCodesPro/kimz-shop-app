# 02 - Global types naming

Renamed the files in `src/types` to `<topic>.types.ts`, for example `theme.ts` became `theme.types.ts`.
They now follow the same pattern as component type files and are easy to tell apart in editor tabs.

## Prompt

Rename the global type files in `src/types` to the `<topic>.types.ts` pattern:

- `theme.ts` to `theme.types.ts`
- `toast.ts` to `toast.types.ts`
- `translation.ts` to `translation.types.ts`
- `typography.ts` to `typography.types.ts`

Apply the same pattern to any other topic file in that folder. Keep `index.ts` as it is, but update its exports.

Use `git mv`. Then update every import that points directly at one of these files. Check both forms: the alias (`@/types/theme`) and relative paths (`../../types/theme`, used for example in `src/store/theme/themeSlice.ts`). Imports from `@/types` need no change.

When finished, run `npx tsc --noEmit` and `npm run lint`. Do not commit. Report the files you renamed and the imports you updated.
