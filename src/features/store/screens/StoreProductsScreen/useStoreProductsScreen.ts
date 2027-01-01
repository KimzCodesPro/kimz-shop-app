import { useTranslation } from "@/hooks";
import { STORE_PRODUCTS } from "@/mockData/stores";
import { useRouter } from "expo-router";

const useStoreProductsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const openProductHandler = (itemId: number) => {
    router.push({
      pathname: "/product",
      params: { itemId },
    });
  };

  return {
    t,
    products: STORE_PRODUCTS,
    openProductHandler,
  };
};

export default useStoreProductsScreen;
