import { Stack } from 'expo-router';
import 'react-native-reanimated';


export default function RootLayout() {

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* o expo-router detecta automaticamente: index.tsx, auth.tsx, cards.tsx */}
    </Stack>
  );
}
