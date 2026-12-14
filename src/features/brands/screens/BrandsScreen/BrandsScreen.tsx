import { Brand } from "@/components/ui/display";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { BRANDS_LIST } from "@/mockData/brands";
import { createGridStyles } from "@/styles";
import { useRouter } from "expo-router";
import { FlatList } from "react-native";

const COLUMNS = 3;
const gridStyles = createGridStyles(COLUMNS);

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
        columnWrapperStyle={gridStyles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Brand
            style={gridStyles.item}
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
