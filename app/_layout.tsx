import { SplashScreen, Stack } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#0F172A' }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0F172A' }, // critical
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(public)/login" />
        <Stack.Screen name="(public)/signin" />
        <Stack.Screen name="(public)/forgot-password" />
        <Stack.Screen name="(public)/unauthorized" />
        <Stack.Screen name="(private)/home" />
      </Stack>
    </View>
  );
}
