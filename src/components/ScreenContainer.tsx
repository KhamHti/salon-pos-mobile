import { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppPreferences } from '../context/AppPreferencesContext';

type ScreenContainerProps = PropsWithChildren<{
  centered?: boolean;
}>;

export function ScreenContainer({ children, centered = false }: ScreenContainerProps) {
  const { colors } = useAppPreferences();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const horizontalPadding = isTablet ? 24 : 16;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[styles.content, centered ? styles.centered : null, { paddingHorizontal: horizontalPadding }]}
        style={styles.scroll}
      >
        <View style={[styles.inner, { maxWidth: isTablet ? 760 : undefined }]}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingTop: 16,
    paddingBottom: 120,
  },
  inner: {
    width: '100%',
    alignSelf: 'center',
  },
  centered: {
    justifyContent: 'center',
  },
});
