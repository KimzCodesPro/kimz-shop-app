import { PRODUCTS_LIST } from "@/features/home/data";
import { useTheme, useTranslation } from "@/hooks";
import { usePathname, useRouter } from "expo-router";

const useNewArrivalScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  // TODO: sort by newest once products have a date
  const products = PRODUCTS_LIST;

  const openProductHandler = (itemId: number) => {
    router.push({
      pathname: "/product",
      // `from` is this page, used by the product's back button
      params: { itemId, from: pathname },
    });
  };

  return { t, colors, products, openProductHandler };
};

export default useNewArrivalScreen;
