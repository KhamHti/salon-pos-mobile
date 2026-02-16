import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppHeader, CustomButton } from '../components/composite';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getDashboardSummary } from '../db/database';
import { DashboardSummary } from '../types/models';
import { AddIcon } from '@/src/components/ui';

const emptySummary: DashboardSummary = {
  voucherCount: 0,
  totalSales: 0,
  lowStockCount: 0,
};

export function HomeScreen() {
  const [summary, setSummary] = useState<DashboardSummary>(emptySummary);
  const { t, colors } = useAppPreferences();
  const router = useRouter();

  const loadData = useCallback(async () => {
    const dashboard = await getDashboardSummary();
    setSummary(dashboard);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadData();
    }, [loadData]),
  );

  return (
    <ScreenContainer>
      <AppHeader title={t('home.title')} />

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.statLabel, { color: colors.mutedText }]}>{t('home.totalVouchers')}</Text>
          <Text style={[styles.statValue, { color: colors.text }]}>{summary.voucherCount}</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.statLabel, { color: colors.mutedText }]}>{t('home.sales')}</Text>
          <Text style={[styles.statValue, { color: colors.text }]}>MMK {summary.totalSales.toFixed(2)}</Text>
        </View>
      </View>

      <View style={[styles.warningCard, { backgroundColor: colors.warningBackground, borderColor: colors.warningBorder }]}>
        <Text style={[styles.warningTitle, { color: colors.warningText }]}>{t('home.lowStock')}</Text>
        <Text style={[styles.warningValue, { color: colors.warningText }]}>{summary.lowStockCount}</Text>
      </View>

      <CustomButton
        label={t('home.createVoucher')}
        icon={AddIcon}
        onPress={() => router.push('/create-voucher')}
        style={styles.primaryBtn}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
  },
  statLabel: {},
  statValue: {
    marginTop: 8,
    fontSize: 24,
    fontWeight: '700',
  },
  warningCard: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  warningTitle: {
    fontWeight: '600',
  },
  warningValue: {
    fontSize: 30,
    fontWeight: '700',
    marginTop: 8,
  },
  primaryBtn: {
    marginTop: 18,
  },
});
