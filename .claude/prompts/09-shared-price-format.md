# 09 - Shared price format

Added one `formatPrice` helper and used it for every price in the app, replacing prices built by hand in 8 components.
Prices used to appear as `$149`, `$ 149` or `$ 149.00`, and now always appear as `$149.00`.

## Prompt

Make every price in the app use one format: a dollar sign, no space, and two decimals (`$149.00`).

1. Add this to `src/utils/price.ts` and export it from `src/utils/index.ts`:

   ```ts
   // The one format for every price in the app: "$149.00".
   export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`;
   ```

2. Replace every price built by hand with `formatPrice(...)`, imported from `@/utils`. Expect to find them in:
   - `ProductCard` (price and discount price)
   - `ProductLineItemCard`
   - `CartItem`
   - the price summary in the cart screen and the one in the checkout screen (`PriceInfo`, or `CartPriceInfo` and `CheckoutPriceInfo`)
   - `StickyFooter` on the product screen (unit price, total and original total)
   - `OrderCard`
   - `OrderSummary`

3. Search for any you missed: `toFixed(` and a `$` placed directly before `{...}` in JSX text. Ignore the `toFixed` calls in `src/utils/scaling.ts`, the discount percentage helper, and HTML template strings such as those in `LegalAndPoliciesScreen`.

Do not change how any amount is calculated, only how it is shown. Update code comments that show the old format.

When finished, run Prettier on the files you edited, then `npx tsc --noEmit` and `npm run lint`. Do not commit. Report each place where the displayed price changed, with the format before and after. Remind me to check on a small phone, in English and Arabic, that a discounted product card still fits both prices on one line.
