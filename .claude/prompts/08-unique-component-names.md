# 08 - Unique component names

Two components were called `Header` and two were called `PriceInfo`, so their files were hard to tell apart in search and tabs.
Each now has its own name: `AuthHeader`, `HomeHeader`, `CartPriceInfo` and `CheckoutPriceInfo`.

## Prompt

Rename these four components so that no two share a name:

| Component | Parent folder | New name |
| --- | --- | --- |
| `Header` | `src/features/auth/components` | `AuthHeader` |
| `Header` | `src/features/home/screens/HomeScreen/components` | `HomeHeader` |
| `PriceInfo` | `src/features/myCart/screens/MyCartScreen/components` | `CartPriceInfo` |
| `PriceInfo` | `src/features/myCart/screens/CheckoutScreen/components` | `CheckoutPriceInfo` |

For each one, rename the folder, all its files, the component, its props type and its style hook. For example, the auth `Header` becomes:

- `AuthHeader/AuthHeader.tsx`
- `AuthHeader/AuthHeader.types.ts`, exporting `AuthHeaderProps`
- `AuthHeader/useAuthHeaderStyles.ts`, exporting `useAuthHeaderStyles`

Then update the `index.ts` that exports it, keeping its lines in alphabetical order, and the screens that use it: `LoginScreen`, `CreateAccountScreen`, `HomeScreen`, `MyCartScreen` and `CheckoutScreen`.

- Work on one component at a time, inside its own feature or screen folder, so that you never mix up the two with the same name.
- Use `git mv`. Run Prettier on the files you edit.
- Do not merge the two `PriceInfo` components. They show different rows (only checkout has tax).
- Change names only, not logic, text or styles.

When finished, run `npx tsc --noEmit` and `npm run lint`, and check that no two component files outside `src/app` share a name. Do not commit. Report what changed.
