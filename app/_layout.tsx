import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { initializeAuth } from '@/lib/auth';

export default function RootLayout() {
  useEffect(() => {
    // Initialize anonymous auth on app startup
    initializeAuth().catch((error) => {
      console.error('Failed to initialize auth:', error);
    });
  }, []);

  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0a0a0a',
          },
          headerTintColor: '#00f0ff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#0a0a0a',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: 'EDGE', headerShown: false }}
        />
        <Stack.Screen name="room/[code]/lobby" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}

