import { VS } from "@/utils";
import { useRef, useState } from "react";
import { View } from "react-native";
import { Carousel, CarouselRef } from "react-native-reanimated-carousel";
import { DEFAULT_AUTOPLAY_INTERVAL } from "./Carousel.constants";
import PaginationDot from "./PaginationDot/PaginationDot";
import { CarouselProps } from "./Carousel.types";
import useCarouselStyles from "./useCarouselStyles";

const RNCarousel = <T,>({
  data,
  height,
  renderItem,
  paginationDotType = "circle",
  loop = false,
  autoplay = false,
  autoplayInterval = DEFAULT_AUTOPLAY_INTERVAL,
  style,
  indicatorContainerStyle,
}: CarouselProps<T>) => {
  const ref = useRef<CarouselRef>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { styles } = useCarouselStyles();

  return (
    <View>
      <Carousel
        ref={ref}
        data={data}
        loop={loop}
        autoplay={autoplay}
        autoplayInterval={autoplayInterval}
        style={[styles.carousel, { height: VS(height) }, style]}
        // onProgressChange updates the dot mid-swipe (onSnapToItem waits until the swipe settles)
        onProgressChange={(p) => setActiveIndex(Math.round(p) % data.length)}
        renderItem={({ item }) => renderItem(item)}
      />
      <View style={[styles.paginationContainer, indicatorContainerStyle]}>
        {data.map((_, index) => (
          <PaginationDot
            key={index}
            paginationDotType={paginationDotType}
            active={index === activeIndex}
            onPress={() => ref.current?.scrollTo({ index, animated: true })}
          />
        ))}
      </View>
    </View>
  );
};

export default RNCarousel;
