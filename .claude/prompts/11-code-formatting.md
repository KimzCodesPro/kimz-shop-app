# 11 - Code formatting

Ran Prettier on the source files that were not formatted yet, and put the exports in `feedback/index.ts` in alphabetical order.
Future diffs will show only real changes, not formatting changes added when a file is saved.

## Prompt

Format the source code with the Prettier version already installed in this project. Do not add or change any Prettier configuration.

1. Check that `git status` is clean, so the formatting stays separate from other work. If it is not, stop and tell me.
2. List the files that need formatting: `npx prettier --list-different "src/**/*.{ts,tsx}"`.
3. Format them: `npx prettier --write "src/**/*.{ts,tsx}"`. Leave JSON files and assets alone.
4. In `src/components/ui/feedback/index.ts`, put the export lines in alphabetical order.

Make no other changes. When finished, run `npx tsc --noEmit` and `npm run lint`, and look through the diff to confirm that only formatting changed. Do not commit. Report the files you formatted.
