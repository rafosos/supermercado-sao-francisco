import { useColorScheme } from '@/hooks/useColorScheme';
import { ThemeProvider as ThemeCustom } from '@/hooks/useTheme';
import { colors } from '@/utils/constants';
import {
  Inter_100Thin,
  Inter_200ExtraLight,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  Inter_900Black,
  useFonts,
} from "@expo-google-fonts/inter";
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

import 'react-native-reanimated';
import { ToastProvider } from 'react-native-toast-notifications';

export default function RootLayout() {
    const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    Inter_100Thin,
    Inter_200ExtraLight,
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Inter_900Black,
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
    <ThemeCustom>
      <ToastProvider>
        <Stack screenOptions={{
          contentStyle: {paddingTop: StatusBar.currentHeight, backgroundColor: colors.preto}
        }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
      </ToastProvider>
    </ThemeCustom>
    </ThemeProvider>
  );
}
