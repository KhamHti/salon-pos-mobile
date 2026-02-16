import { StyleSheet } from 'react-native';

import { useAppPreferences } from '@/src/context/AppPreferencesContext';
import { ChevronLeftIcon, Icon, Pressable, Text, View } from '@/src/components/ui';

type AppHeaderProps = {
  title: string;
  showBack?: boolean;
  onBackPress?: () => void;
};

export function AppHeader({ title, showBack = false, onBackPress }: AppHeaderProps) {
  const { colors } = useAppPreferences();

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {showBack ? (
          <Pressable style={[styles.backButton, { borderColor: colors.border }]} onPress={onBackPress}>
            <Icon as={ChevronLeftIcon} size="lg" className="text-typography-500" style={{ color: colors.mutedText }} />
          </Pressable>
        ) : (
          <View style={styles.backPlaceholder} />
        )}

        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {title}
        </Text>

        <View style={styles.backPlaceholder} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  row: {
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backPlaceholder: {
    width: 72,
  },
  backButton: {
    width: 72,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    paddingHorizontal: 8,
  },
});
