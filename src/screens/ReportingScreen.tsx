import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput } from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as XLSX from 'xlsx';

import { AppHeader, CustomButton } from '../components/composite';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getVouchersBetween } from '../db/database';

function toLocalDateTime(value: string, endOfDay = false) {
  const date = new Date(value);
  if (endOfDay) {
    date.setHours(23, 59, 59, 999);
  } else {
    date.setHours(0, 0, 0, 0);
  }
  return date.toISOString();
}

export function ReportingScreen() {
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const { t, colors, language } = useAppPreferences();

  const handleExport = async () => {
    if (!startDate || !endDate) {
      Alert.alert(t('reports.missingDateTitle'), t('reports.missingDateBody'));
      return;
    }

    setLoading(true);

    try {
      const vouchers = await getVouchersBetween(toLocalDateTime(startDate), toLocalDateTime(endDate, true));

      if (vouchers.length === 0) {
        Alert.alert(t('reports.noDataTitle'), t('reports.noDataBody'));
        return;
      }

      const rows = vouchers.map((voucher) => ({
        VoucherID: voucher.id,
        Customer: voucher.customerName,
        Service: voucher.serviceName,
        AmountMMK: voucher.amount,
        Note: voucher.note ?? '',
        CreatedAt: new Date(voucher.createdAt).toLocaleString(language === 'my' ? 'my-MM' : 'en-US'),
      }));

      const worksheet = XLSX.utils.json_to_sheet(rows);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Voucher Report');

      const base64 = XLSX.write(workbook, { type: 'base64', bookType: 'xlsx' });
      const fileUri = `${FileSystem.cacheDirectory ?? FileSystem.documentDirectory}voucher-report-${Date.now()}.xlsx`;

      await FileSystem.writeAsStringAsync(fileUri, base64, {
        encoding: FileSystem.EncodingType.Base64,
      });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          dialogTitle: t('reports.shareTitle'),
        });
      } else {
        Alert.alert(t('reports.exportedTitle'), `Report saved to ${fileUri}`);
      }
    } catch {
      Alert.alert(t('reports.exportFailTitle'), t('reports.exportFailBody'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <AppHeader title={t('reports.title')} />
      <Text style={[styles.label, { color: colors.text }]}>{t('reports.startDate')}</Text>
      <TextInput
        style={[styles.input, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
        value={startDate}
        onChangeText={setStartDate}
        autoCapitalize="none"
        placeholder="YYYY-MM-DD"
        placeholderTextColor={colors.mutedText}
      />
      <Text style={[styles.label, { color: colors.text }]}>{t('reports.endDate')}</Text>
      <TextInput
        style={[styles.input, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
        value={endDate}
        onChangeText={setEndDate}
        autoCapitalize="none"
        placeholder="YYYY-MM-DD"
        placeholderTextColor={colors.mutedText}
      />

      <CustomButton
        label={loading ? t('reports.generating') : t('reports.download')}
        onPress={() => void handleExport()}
        disabled={loading}
        style={styles.primaryButton}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  label: {
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  primaryButton: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
});
