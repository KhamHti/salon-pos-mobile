import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppHeader } from '../components/composite/AppHeader';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { listVouchers } from '../db/database';
import { Voucher } from '../types/models';

export function VoucherHistoryScreen() {
  const [search, setSearch] = useState('');
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const { t, language, colors } = useAppPreferences();
  const router = useRouter();

  const loadVouchers = useCallback(async (query: string) => {
    const rows = await listVouchers(query);
    setVouchers(rows);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadVouchers(search);
    }, [loadVouchers, search]),
  );

  const filteredVouchers = useMemo(() => vouchers, [vouchers]);

  return (
    <ScreenContainer>
      <AppHeader title={t('history.title')} />
      <TextInput
        value={search}
        onChangeText={(next) => {
          setSearch(next);
          void loadVouchers(next);
        }}
        placeholder={t('history.searchPlaceholder')}
        placeholderTextColor={colors.mutedText}
        style={[styles.search, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
      />

      <View style={styles.list}>
        {filteredVouchers.map((voucher) => (
          <Pressable
            key={voucher.id}
            style={[styles.item, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => router.push(`/voucher/${voucher.id}`)}
          >
            <View style={styles.topRow}>
              <View style={styles.leftArea}>
                <Text style={[styles.itemTitle, { color: colors.text }]} numberOfLines={1}>
                  {voucher.customerName}
                </Text>
                <Text style={[styles.itemMeta, { color: colors.mutedText }]} numberOfLines={2}>
                  {voucher.serviceName}
                </Text>
              </View>
              <Text style={[styles.amount, { color: colors.text }]} numberOfLines={1}>
                MMK {voucher.amount.toFixed(0)}
              </Text>
            </View>
            <View style={styles.bottomRow}>
              <Text style={[styles.voucherId, { color: colors.mutedText }]}>#{voucher.id}</Text>
              <Text style={[styles.date, { color: colors.mutedText }]}> 
                {new Date(voucher.createdAt).toLocaleString(language === 'my' ? 'my-MM' : 'en-US')}
              </Text>
            </View>
          </Pressable>
        ))}

        {filteredVouchers.length === 0 ? <Text style={[styles.empty, { color: colors.mutedText }]}>{t('history.empty')}</Text> : null}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  search: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  list: {
    marginTop: 12,
    gap: 10,
  },
  item: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  leftArea: {
    flex: 1,
    minWidth: 0,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  itemMeta: {
    marginTop: 2,
    lineHeight: 22,
  },
  amount: {
    fontWeight: '700',
    minWidth: 104,
    textAlign: 'right',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  voucherId: {
    fontSize: 12,
  },
  date: {
    fontSize: 12,
    textAlign: 'right',
    flexShrink: 1,
  },
  empty: {
    textAlign: 'center',
    marginTop: 18,
  },
});
