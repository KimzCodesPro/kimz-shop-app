import { productSample } from "@/assets/images";

const MY_ORDERS_LIST = [
  {
    orderNumber: "#10234",
    products: [
      { id: "1", title: "Marc Jacobs Mini", imgSrc: productSample },
      { id: "2", title: "Second Item", imgSrc: productSample },
      { id: "3", title: "Third Item", imgSrc: productSample },
    ],
    total: 377,
    status: "onProgress",
  },
  {
    orderNumber: "#10235",
    products: [{ id: "4", title: "Fourth Item", imgSrc: productSample }],
    total: 129,
    status: "onProgress",
  },
] as const;

const HISTORY_ORDERS_LIST = [
  {
    orderNumber: "#10120",
    products: [{ id: "5", title: "Fifth Item", imgSrc: productSample }],
    total: 59,
    status: "completed",
  },
  {
    orderNumber: "#10121",
    products: [{ id: "6", title: "Sixth Item", imgSrc: productSample }],
    total: 99,
    status: "cancelled",
  },
] as const;

// Toggles to preview each tab with or without orders.
const HAS_MY_ORDERS: boolean = true;
const HAS_HISTORY_ORDERS: boolean = true;

const ORDER = {
  orderNumber: "#KMZ-2024-0142",
  placedAt: "May 15, 2024",
  status: "onProgress",
} as const;

const ORDER_SUMMARY = {
  subtotal: 234.45,
  shipping: 4.0,
  total: 238.45,
} as const;

const ORDER_ITEMS = [
  {
    id: "1",
    image: productSample,
    title: "Bix Bag Limited Edition",
    color: "Black",
    quantity: 1,
    price: 149,
  },
  {
    id: "2",
    image: productSample,
    title: "Second Item",
    color: "Beige",
    quantity: 2,
    price: 42.5,
  },
  {
    id: "3",
    image: productSample,
    title: "Third Item",
    color: "Navy",
    quantity: 1,
    price: 0.95,
  },
];

const TRACKING_STEPS = [
  { stage: "orderPlaced", date: "May 15", time: "14:23" },
  {
    stage: "shipped",
    date: "May 16",
    time: "09:12",
    location: "Cairo Warehouse",
  },
  {
    stage: "inTransit",
    date: "May 17",
    time: "08:04",
    location: "Now in Alexandria",
  },
  { stage: "delivered", date: "Estimated May 20" },
] as const;

const ACTIVE_STAGE = "inTransit";

const ORDER_TRACKING = {
  trackingNumber: "DHL-9847-2018",
  carrier: "DHL Express",
  estimatedDelivery: "May 20",
  item: {
    image: productSample,
    title: "Bix Bag Limited Edition 229",
    brand: "Linar 1883",
  },
} as const;

export {
  ACTIVE_STAGE,
  HAS_HISTORY_ORDERS,
  HAS_MY_ORDERS,
  HISTORY_ORDERS_LIST,
  MY_ORDERS_LIST,
  ORDER,
  ORDER_ITEMS,
  ORDER_SUMMARY,
  ORDER_TRACKING,
  TRACKING_STEPS,
};
