import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown : false}}/>
      <Stack.Screen name="add-edit-crud" options={{ headerShown : false}}/>
    </Stack>
  );
}
