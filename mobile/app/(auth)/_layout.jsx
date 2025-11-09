import { Redirect, Stack, Slot } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";

export default function AuthRoutesLayout() {
  const { isSignedIn } = useAuth();

  if (isSignedIn) return <Redirect href="/" />;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* 👇 This Slot is REQUIRED in Expo Router v6 */}
      <Slot />
    </Stack>
  );
}