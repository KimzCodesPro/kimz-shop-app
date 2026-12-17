import { Brand } from "@/components/ui/display";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { BRANDS_LIST } from "@/mockData/brands";
import { FlashList } from "@shopify/flash-list";
import { useRouter } from "expo-router";
import styles from "./BrandsScreen.styles";

// where the brand sits in each of the 3 columns
const COLUMN_ALIGN = ["flex-start", "center", "flex-end"] as const;

const BrandsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("home_popularBrands")} goBack />}
    >
      <FlashList
        data={BRANDS_LIST}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <Brand
            style={[styles.brand, { alignSelf: COLUMN_ALIGN[index % 3] }]}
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
