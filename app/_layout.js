import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="home" />
      <Stack.Screen name="send" />
      <Stack.Screen name="send-amount" />
      <Stack.Screen name="vault" />
      <Stack.Screen name="vault-detail" />
      <Stack.Screen name="create-vault" />
      <Stack.Screen name="rewards" />
    </Stack>
  );
}