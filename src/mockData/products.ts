import {
  brandSample3,
  productSample,
  productSample2,
  productSample3,
  productSample4,
} from "@/assets/images";
import { ColorOption } from "@/features/productDetails/screens/ProductDetailsScreen/components/ColorSwitcher/ColorSwitcher.types";

const PRODUCTS_SLIDES = [
  {
    id: 1,
    title: "Summer Sale 50% Off",
    tag: "summer",
    shopName: "Shop Now",
    img: productSample,
  },
  {
    id: 2,
    title: "Winter Sale 30% Off",
    tag: "winter",
    shopName: "Shop Now",
    img: productSample,
  },
  {
    id: 3,
    title: "Spring Sale 20% Off",
    tag: "spring",
    shopName: "Shop Now",
    img: productSample,
  },
];

// brandId and brand match an item in BRANDS_LIST (./brands)
const PRODUCTS_LIST = [
  {
    id: 1,
    productName: "Marc Jacobs Mini",
    brandId: 3,
    brand: "Marc Jacobs",
    price: 149,
    salePrice: 99,
    img: productSample,
  },
  {
    id: 2,
    productName: "Second Item",
    brandId: 1,
    brand: "Adidas",
    price: 99,
    img: productSample2,
  },
  {
    id: 3,
    productName: "Third Item",
    brandId: 2,
    brand: "Nike",
    price: 79,
    salePrice: 49,
    img: productSample3,
  },
  {
    id: 4,
    productName: "Fourth Item",
    brandId: 4,
    brand: "Prada",
    price: 129,
    img: productSample4,
  },
  {
    id: 5,
    productName: "Fifth Item",
    brandId: 1,
    brand: "Adidas",
    price: 59,
    salePrice: 39,
    img: productSample,
  },
  {
    id: 6,
    productName: "Sixth Item",
    brandId: 2,
    brand: "Nike",
    price: 89,
    img: productSample2,
  },
  {
    id: 7,
    productName: "Seventh Item",
    brandId: 4,
    brand: "Prada",
    price: 109,
    salePrice: 69,
    img: productSample3,
  },
];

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
  PRODUCTS_LIST,
  PRODUCTS_SLIDES,
  PRODUCT_COLORS,
  PRODUCT_IMAGES,
  PRODUCT_ORIGINAL_PRICE,
  PRODUCT_PRICE,
  PRODUCT_STORE,
};
