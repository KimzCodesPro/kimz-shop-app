type ProductSlide = {
  id: number;
  title: string;
  shopName: string;
  tag: string;
  img: string;
};

type Product = {
  id: number;
  productName: string;
  brand: string;
  price: number;
  salePrice?: number;
  img: string;
};

type BrandItem = {
  id: number;
  name: string;
  logo: string;
};

export type HomeTabProps = {
  slides: ProductSlide[];
  products: Product[];
  brands: BrandItem[];
};
