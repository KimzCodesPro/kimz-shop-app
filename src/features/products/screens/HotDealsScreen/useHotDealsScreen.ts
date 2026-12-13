import { PRODUCTS_LIST } from "@/features/home/data";
import { useTheme, useTranslation } from "@/hooks";
import { usePathname, useRouter } from "expo-router";

const useHotDealsScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  // TODO: show only discounted products, shows all products for now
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

export default useHotDealsScreen;
