import { brandSample3, productSample } from "@/assets/images";
import { ColorOption } from "./components/ColorSwitcher/types";

// sample data until real product data is connected
const PRODUCT_IMAGES = [productSample, productSample, productSample];

// current price, already 20% off (the backend sends it discounted)
const PRODUCT_PRICE = 149;

// price before the discount; undefined when there is no discount
const PRODUCT_ORIGINAL_PRICE: number | undefined = 186.25;

const PRODUCT_STORE = {
  name: "Marc Jacobs",
  followerNumber: 860,
  imgSrc: brandSample3,
};

const PRODUCT_COLORS: ColorOption[] = [
  { name: "Brown", code: "#a16207" },
  { name: "Black", code: "#0f1117" },
  { name: "Teal", code: "#0d9488" },
  { name: "Green", code: "#22c55e" },
  { name: "Red", code: "#dc2626" },
  { name: "Purple", code: "#a855f7" },
  { name: "Orange", code: "#fb923c" },
];

export {
  PRODUCT_COLORS,
  PRODUCT_IMAGES,
  PRODUCT_ORIGINAL_PRICE,
  PRODUCT_PRICE,
  PRODUCT_STORE,
};
