import {
  productSample,
  productSample2,
  productSample3,
  productSample4,
} from "@/assets/images";

const PRODUCTS_SLIDES = [
  {
    id: 1,
    title: "Summer Sale 50% Off",
    shopName: "Shop Now",
    img: productSample,
  },
  {
    id: 2,
    title: "Winter Sale 30% Off",
    shopName: "Shop Now",
    img: productSample,
  },
  {
    id: 3,
    title: "Spring Sale 20% Off",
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

export { PRODUCTS_LIST, PRODUCTS_SLIDES };
