import { Gutter, SectionTitle } from "@/components/ui/layout";
import { Fragment } from "react";
import { ScrollView, View } from "react-native";
import { SectionProps } from "./Section.types";
import useSectionStyles from "./useSectionStyles";

const Section = <T,>({
  title,
  actionBtn,
  items,
  renderItem,
  itemHorizontalSpace,
}: SectionProps<T>) => {
  const styles = useSectionStyles(itemHorizontalSpace);

  return (
    <View style={styles.container}>
      <Gutter>
        <SectionTitle title={title} actionBtn={actionBtn} />
      </Gutter>
      <Gutter paddingSides="start">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {items.map((item, index) => (
            <Fragment key={index}>{renderItem(item, index)}</Fragment>
          ))}
        </ScrollView>
      </Gutter>
    </View>
  );
};

export default Section;
