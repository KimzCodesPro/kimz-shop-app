import { brandSample, brandSample2, brandSample3 } from "@/assets/images";
import { PRODUCTS_LIST, PRODUCTS_SLIDES } from "./products";

// sample data until real store data is connected
const STORE = {
  name: "Marc Jacobs",
  followerNumber: 860,
  imgSrc: brandSample3,
};

// reuse the home samples so the store looks filled in
const STORE_SLIDES = PRODUCTS_SLIDES;
const STORE_PRODUCTS = PRODUCTS_LIST;

const STORES_LIST = [
  { id: 1, name: "Adidas", followerNumber: 1240, imgSrc: brandSample },
  { id: 2, name: "Nike", followerNumber: 3580, imgSrc: brandSample2 },
  { id: 3, name: "Marc Jacobs", followerNumber: 860, imgSrc: brandSample3 },
];

// Toggle to preview the screen with or without followed stores.
const HAS_STORES: boolean = true;

export { HAS_STORES, STORE, STORE_PRODUCTS, STORE_SLIDES, STORES_LIST };
