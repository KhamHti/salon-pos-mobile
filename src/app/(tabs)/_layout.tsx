import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { useAppPreferences } from '@/src/context/AppPreferencesContext';

export default function TabsLayout() {
  const { colors, t } = useAppPreferences();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedText,
        tabBarStyle: {
          height: 62,
          paddingTop: 6,
          paddingBottom: 8,
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            index: 'home-outline',
            history: 'receipt-outline',
            reports: 'bar-chart-outline',
            settings: 'settings-outline',
          };

          return <Ionicons name={iconMap[route.name] ?? 'ellipse-outline'} color={color} size={size} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: t('tab.home') }} />
      <Tabs.Screen name="history" options={{ title: t('tab.history') }} />
      <Tabs.Screen name="reports" options={{ title: t('tab.reports') }} />
      <Tabs.Screen name="settings" options={{ title: t('tab.settings') }} />
    </Tabs>
  );
}
