import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppHeader, CustomButton } from '../components/composite';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppPreferences, ThemeMode } from '../context/AppPreferencesContext';
import { useAuth } from '../context/AuthContext';
import { Language } from '../localization/translations';

export function SettingsScreen() {
  const { t, colors, themeMode, setThemeMode, language, setLanguage } = useAppPreferences();
  const { signOut } = useAuth();
  const router = useRouter();

  const renderSelectButtons = <T extends string>(
    options: Array<{ value: T; label: string }>,
    selected: T,
    onChange: (value: T) => void,
  ) => (
    <View style={[styles.selectorRow, { borderColor: colors.border, backgroundColor: colors.card }]}>
      {options.map((option) => {
        const active = option.value === selected;
        return (
          <Pressable
            key={option.value}
            style={[
              styles.selectorButton,
              {
                backgroundColor: active ? colors.primary : 'transparent',
                borderColor: active ? colors.primary : colors.border,
              },
            ]}
            onPress={() => onChange(option.value)}
          >
            <Text style={[styles.selectorText, { color: active ? colors.primaryText : colors.text }]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );

  const handleSignOut = async () => {
    await signOut();
    router.replace('/login');
  };

  return (
    <ScreenContainer>
      <AppHeader title={t('settings.title')} />

      <View style={styles.menu}>
        <View style={[styles.preferenceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.preferenceTitle, { color: colors.text }]}>{t('settings.theme')}</Text>
          {renderSelectButtons<ThemeMode>(
            [
              { value: 'light', label: t('settings.light') },
              { value: 'dark', label: t('settings.dark') },
            ],
            themeMode,
            setThemeMode,
          )}
        </View>

        <View style={[styles.preferenceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.preferenceTitle, { color: colors.text }]}>{t('settings.language')}</Text>
          {renderSelectButtons<Language>(
            [
              { value: 'en', label: t('settings.english') },
              { value: 'my', label: t('settings.myanmar') },
            ],
            language,
            setLanguage,
          )}
        </View>

        <Pressable
          style={[styles.tile, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/service-management')}
        >
          <Text style={[styles.tileTitle, { color: colors.text }]}>{t('settings.servicesTitle')}</Text>
          <Text style={[styles.tileMeta, { color: colors.mutedText }]}>{t('settings.servicesMeta')}</Text>
        </Pressable>

        <Pressable
          style={[styles.tile, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/inventory-management')}
        >
          <Text style={[styles.tileTitle, { color: colors.text }]}>{t('settings.inventoryTitle')}</Text>
          <Text style={[styles.tileMeta, { color: colors.mutedText }]}>{t('settings.inventoryMeta')}</Text>
        </Pressable>

        <CustomButton
          label={t('settings.signOut')}
          onPress={() => void handleSignOut()}
          action="negative"
          style={styles.signOutBtn}
          textStyle={styles.signOutText}
          backgroundColor="#dc2626"
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  menu: {
    gap: 10,
    flex: 1,
  },
  preferenceCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 8,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  selectorRow: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 4,
    flexDirection: 'row',
    gap: 8,
  },
  selectorButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  selectorText: {
    fontWeight: '600',
  },
  tile: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  tileTitle: {
    fontWeight: '700',
    fontSize: 16,
  },
  tileMeta: {
    marginTop: 4,
  },
  signOutBtn: {
    alignSelf: 'center',
    width: 140,
    marginTop: 'auto',
  },
  signOutText: {
    color: '#ffffff',
  },
});
