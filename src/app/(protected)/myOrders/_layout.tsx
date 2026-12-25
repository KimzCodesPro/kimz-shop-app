import { Stack } from "expo-router";

const MyOrdersLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="orderDetails" />
      <Stack.Screen name="orderTracking" />
    </Stack>
  );
};

export default MyOrdersLayout;
