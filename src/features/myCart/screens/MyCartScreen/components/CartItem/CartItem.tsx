import { productPlaceholder } from "@/assets/images";
import { CheckBox, QuantityStepper } from "@/components/ui/inputs";
import { Typography } from "@/components/ui/typography";
import { formatPrice } from "@/utils";
import { Image } from "expo-image";
import { Pressable, View } from "react-native";
import type { CartItemProps } from "./CartItem.types";
import useCartItemStyles from "./useCartItemStyles";

const CartItem = ({
  itemId,
  image,
  product,
  color,
  price,
  selected,
  quantity,
  onItemSelected,
  onQuantityChange,
}: CartItemProps) => {
  const { styles, colors } = useCartItemStyles();

  const checkBoxHandler = () => {
    onItemSelected(itemId);
  };

  const onQuantityChangeHandler = (quantity: number) => {
    onQuantityChange(itemId, quantity);
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={checkBoxHandler}>
        <CheckBox isChecked={selected} />
      </Pressable>
      <Image
        source={image}
        placeholder={productPlaceholder}
        placeholderContentFit="cover"
        contentFit="cover"
        style={styles.productImage}
        transition={1000}
      />
      <View style={styles.detailsContainer}>
        <Typography
          variant="normalBold"
          numberOfLines={1}
          color={colors.foreground.primary}
        >
          {product}
        </Typography>
        <View style={styles.detailsContainerColor}>
          <Typography variant="normalLight" color={colors.foreground.primary}>
            Color:
          </Typography>
          <Typography variant="normalLight" color={colors.foreground.secondary}>
            {color}
          </Typography>
        </View>
        <View style={styles.detailsContainerQuantity}>
          <QuantityStepper
            startQuantity={quantity}
            onQuantityChange={onQuantityChangeHandler}
          />
          <Typography variant="mediumBold" color={colors.foreground.primary}>
            {formatPrice(price)}
          </Typography>
        </View>
      </View>
    </View>
  );
};

export default CartItem;
