# 06 - Spelling fixes in names

Fixed misspelled names in the code, such as `ShopingCart` to `ShoppingCart` and `defaultIndecator` to `defaultIndicator`.
Renamed the `StatusBill` component to `StatusPill`, because a small rounded label is called a "pill".

## Prompt

Fix these names everywhere in `src`:

| Wrong | Correct | Where |
| --- | --- | --- |
| `StatusBill` | `StatusPill` | the component in `src/components/ui/feedback` |
| `ShopingCart` | `ShoppingCart` | the icon in `src/components/icons/components` |
| `defaultIndecator` | `defaultIndicator` | `AddressCard` and its styles |
| `notifcationIndicator` | `notificationIndicator` | the home screen header and its styles |
| "homex indicator" | "home indicator" | a comment in the `ScreenLayout` styles |

- For `StatusBill`, rename the folder, every file in it, the component, its style hook, its types (`StatusBillProps`, `StatusBillVariant`), its helper (`getStatusBillColors`), its export in `feedback/index.ts` and every use. Keep the lines in that `index.ts` in alphabetical order.
- For `ShopingCart`, rename the file and the component, and update `iconMap.ts`. Keep the icon key `"shopping-cart"`, so nothing that uses the icon has to change.
- Use `git mv` for files and folders.
- Skip any fix that is already done.

Change names only, not behavior. When finished, run `npx tsc --noEmit` and `npm run lint`, and do a case-insensitive search for `indecator`, `shoping`, `statusbill`, `notifcation` and `homex`. Do not commit. Report what changed, and list any other misspelled names you notice without fixing them.
