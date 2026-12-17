# 05 - Clear type names

Renamed types whose names were too generic, such as `SizeType` to `ButtonSize`, so the name says what the type belongs to.
Also made `AddressTypes` singular and renamed one of two different types that were both called `Order`.

## Prompt

Rename these types everywhere they are used in `src`:

| Old | New | Defined in |
| --- | --- | --- |
| `SizeType` | `ButtonSize` | the `Button` types file |
| `VariantType` | `ButtonVariant` | the `Button` types file |
| `StatusType` | `FieldStatus` | the types file in `src/components/ui/inputs/fields/shared` |
| `AddressTypes` | `AddressType` | the `AddressCard` types file |
| `Order` | `OrderInfoData` | **only** the one in the `OrderInfo` types file (`orderNumber`, `placedAt`, `status`) |

- There are two types called `Order`. Keep the one in the `OrderCard` types file (`orderNumber`, `products`, `total`, `status`) as `Order`, because `OrderList` uses it.
- Match whole names only. `StatusType` must not affect names that merely contain it.
- Keep prop names the same. `OrderInfo` still takes a prop called `order`.
- Keep `ToastType`, `CardType`, `EmptyStateType` and `PaginationDotType`. There, "Type" means "which kind".
- Before renaming, check that none of the new names is already used for something else. Skip any rename that is already done.

Change names only, not the values of the types. When finished, run `npx tsc --noEmit` and `npm run lint`, and search for leftover old names. Do not commit. Report what changed.
