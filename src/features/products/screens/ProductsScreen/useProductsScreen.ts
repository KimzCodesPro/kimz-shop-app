import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useLocalSearchParams, usePathname, useRouter } from "expo-router";

const useProductsScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const { filterBy, filterValue } = useLocalSearchParams<{
    filterBy: string;
    filterValue: string;
  }>();
  console.log({ filterBy, filterValue });
  // TODO: use the `filterBy` and `filterValue` route params, shows all products for now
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

export default useProductsScreen;
