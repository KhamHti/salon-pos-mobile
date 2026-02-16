import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { GluestackUIProvider } from '@/src/components/ui/gluestack-ui-provider';
import { AppPreferencesProvider, useAppPreferences } from '@/src/context/AppPreferencesContext';
import { AuthProvider, useAuth } from '@/src/context/AuthContext';
import { initializeDatabase } from '@/src/db/database';
import '@/global.css';

function AppNavigator() {
  const [dbReady, setDbReady] = useState(false);
  const { themeMode, t, colors } = useAppPreferences();
  const { isReady, isAuthenticated } = useAuth();

  useEffect(() => {
    initializeDatabase()
      .then(() => setDbReady(true))
      .catch(() => setDbReady(false));
  }, []);

  return (
    <GluestackUIProvider mode={themeMode}>
      <SafeAreaProvider>
        {!dbReady || !isReady ? (
          <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.text }]}>{t('app.loading')}</Text>
          </View>
        ) : isAuthenticated ? (
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="create-voucher" />
            <Stack.Screen name="voucher/[id]" />
            <Stack.Screen name="service-management" />
            <Stack.Screen name="inventory-management" />
            <Stack.Screen name="login" />
          </Stack>
        ) : (
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="login" />
          </Stack>
        )}
      </SafeAreaProvider>
    </GluestackUIProvider>
  );
}

export default function RootLayout() {
  return (
    <AppPreferencesProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </AppPreferencesProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontWeight: '600',
  },
});
