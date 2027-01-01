import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useRouter } from "expo-router";

const useNewArrivalScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();
  const router = useRouter();

  // TODO: sort by newest once products have a date
  const products = PRODUCTS_LIST;

  const openProductHandler = (itemId: number) => {
    router.push({
      pathname: "/product",
      params: { itemId },
    });
  };

  return { t, colors, products, openProductHandler };
};

export default useNewArrivalScreen;
