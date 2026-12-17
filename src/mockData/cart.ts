import { productSample, productSample2, productSample3 } from "@/assets/images";
import { ProductLineItem } from "@/components/ui/card/ProductLineItemCard/ProductLineItemCard.types";

const CART_SHIPPING = 4;

const CART_ITEMS = [
  {
    id: "1",
    image: productSample,
    title: "Bix Bag2 Limited Edition Edition Edition ",
    color: "Black",
    quantity: 1,
    price: 149,
    selected: false,
  },
  {
    id: "2",
    image: productSample2,
    title: "Seconds Item",
    color: "Beige",
    quantity: 2,
    price: 42.5,
    selected: false,
  },
  {
    id: "3",
    image: productSample3,
    title: "Third Item",
    color: "Navy",
    quantity: 1,
    price: 0.95,
    selected: false,
  },
];

// Toggle to preview the screen with or without cart items.
const HAS_CART_ITEMS: boolean = true;

const CHECKOUT_ADDRESSES = [
  {
    id: "1",
    city: "Cairo",
    address: "12 El Nasr Street, Nasr City",
    type: "home",
  },
  {
    id: "2",
    city: "Alexandria",
    address: "8 El Geish Road, Sidi Gaber",
    type: "apartment",
  },
  {
    id: "3",
    city: "Giza",
    address: "45 Gameat El Dewal El Arabeya, Mohandessin",
    type: "office",
  },
] as const;

const CHECKOUT_PAYMENTS = [
  {
    id: "1",
    cardNumber: "4242",
    cardType: "Visa",
    expiryDate: "08/28",
    variant: "info",
    isDefault: true,
  },
  {
    id: "2",
    cardNumber: "5555",
    cardType: "Mastercard",
    expiryDate: "11/27",
    variant: "warning",
    isDefault: false,
  },
  {
    id: "3",
    cardNumber: "1881",
    cardType: "Visa",
    expiryDate: "03/29",
    variant: "info",
    isDefault: false,
  },
] as const;

const CHECKOUT_ITEMS: ProductLineItem[] = [
  {
    id: "1",
    image: productSample2,
    title: "Classic Cotton T-Shirt",
    color: "Black",
    quantity: 2,
    price: 24.99,
  },
  {
    id: "2",
    image: productSample3,
    title: "Slim Fit Denim Jeans",
    color: "Blue",
    quantity: 1,
    price: 49.99,
  },
];

const CHECKOUT_PRICES = {
  subtotal: 400,
  shipping: 8,
  tax: 26.58,
  total: 477,
};

export {
  CART_ITEMS,
  CART_SHIPPING,
  CHECKOUT_ADDRESSES,
  CHECKOUT_ITEMS,
  CHECKOUT_PAYMENTS,
  CHECKOUT_PRICES,
  HAS_CART_ITEMS,
};
