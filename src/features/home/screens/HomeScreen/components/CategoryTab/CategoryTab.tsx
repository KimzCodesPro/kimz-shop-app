import { Gutter } from "@/components/ui/layout";
import { useRouter } from "expo-router";
import CategoryCard from "../CategoryCard/CategoryCard";
import styles from "./CategoryTab.styles";
import { CategoryTabProps } from "./CategoryTab.types";

const CategoryTab = ({ categories }: CategoryTabProps) => {
  const router = useRouter();

  return (
    <Gutter style={styles.container}>
      {categories.map(({ id, categoryName, productsCount, img }) => (
        <CategoryCard
          key={id}
          categoryName={categoryName}
          productsCount={productsCount}
          imgSrc={img}
          onPress={() =>
            router.push({
              pathname: "/products",
              params: { filterBy: "categoryId", filterValue: id },
            })
          }
        />
      ))}
    </Gutter>
  );
};

export default CategoryTab;
