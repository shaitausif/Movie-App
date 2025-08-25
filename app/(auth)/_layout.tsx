import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation : "fade" }}>
      <Stack.Screen name="login" />
      {/* Add more auth screens later like register, forgotPassword etc */}
      <Stack.Screen name="signup" />
    </Stack>
  );
}
