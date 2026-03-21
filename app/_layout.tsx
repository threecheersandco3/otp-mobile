import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ title: "Login", headerShown: false }}
        />
        <Stack.Screen
          name="otp"
          options={{ title: "Verify OTP" }}
        />
        <Stack.Screen
          name="home"
          options={{ title: "Home" }}
        />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Info" }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}