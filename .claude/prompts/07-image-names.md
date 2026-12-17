# 07 - Image names

Renamed the four `sample_brand` images to `sample-brand`.
All sample images now use dashes, like `sample-product.jpg`.

## Prompt

In `src/assets/images`, rename the images that use an underscore so they use a dash, like the other sample images:

- `sample_brand.png` to `sample-brand.png`
- `sample_brand2.png` to `sample-brand2.png`
- `sample_brand3.webp` to `sample-brand3.webp`
- `sample_brand4.webp` to `sample-brand4.webp`

Use `git mv`. Then update the `require()` paths in `src/assets/images/index.ts`, keeping the exported names (`brandSample`, `brandSample2`, ...) the same. Search the whole project except `node_modules` for any other use of the old file names, including `app.json`.

TypeScript does not catch a wrong `require()` path for an image, so check that every image path in `index.ts` exists on disk. Then run `npx tsc --noEmit` and `npm run lint`. Do not commit. Report what changed.
