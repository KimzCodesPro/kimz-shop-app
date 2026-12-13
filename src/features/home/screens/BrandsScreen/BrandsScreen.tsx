import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { useRouter } from "expo-router";
import { Brand } from "../../components";
import { BRANDS_LIST } from "../../data";
import { FlatList } from "react-native";
import styles, { COLUMNS } from "./brandsScreenStyles";

const BrandsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("home_popularBrands")} goBack />}
    >
      <FlatList
        data={BRANDS_LIST}
        numColumns={COLUMNS}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Brand
            style={styles.brand}
            logoStyle={styles.logo}
            name={item.name}
            logo={item.logo}
            onPress={() =>
              router.push({
                pathname: "/products",
                params: { filterBy: "brandId", filterValue: item.id },
              })
            }
          />
        )}
      />
    </ScreenLayout>
  );
};

export default BrandsScreen;
