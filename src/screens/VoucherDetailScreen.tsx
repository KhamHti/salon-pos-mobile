import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { AppHeader, CustomButton } from '../components/composite';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { getVoucherById } from '../db/database';
import { Voucher } from '../types/models';
import { Text, View } from '@/src/components/ui';

export function VoucherDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { t, language, colors } = useAppPreferences();
  const [voucher, setVoucher] = useState<Voucher | null>(null);

  const voucherId = useMemo(() => Number(id), [id]);

  useEffect(() => {
    async function loadVoucher() {
      if (Number.isNaN(voucherId) || voucherId <= 0) {
        setVoucher(null);
        return;
      }
      const row = await getVoucherById(voucherId);
      setVoucher(row);
    }

    void loadVoucher();
  }, [voucherId]);

  const voucherHtml = useMemo(() => {
    if (!voucher) return '';
    return `
      <html>
        <body style="font-family: Arial; padding: 20px;">
          <h2>Voucher Detail</h2>
          <p><strong>Voucher ID:</strong> #${voucher.id}</p>
          <p><strong>Customer:</strong> ${voucher.customerName}</p>
          <p><strong>Services / Products:</strong> ${voucher.serviceName}</p>
          <p><strong>Amount:</strong> MMK ${voucher.amount.toFixed(0)}</p>
          <p><strong>Note:</strong> ${voucher.note?.trim() || '-'}</p>
          <p><strong>Created At:</strong> ${new Date(voucher.createdAt).toLocaleString(language === 'my' ? 'my-MM' : 'en-US')}</p>
        </body>
      </html>
    `;
  }, [language, voucher]);

  const handleDownloadPdf = async () => {
    if (!voucherHtml) return;
    const { uri } = await Print.printToFileAsync({ html: voucherHtml });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Download Voucher PDF',
      });
    }
  };

  const handlePrint = async () => {
    if (!voucherHtml) return;
    await Print.printAsync({ html: voucherHtml });
  };

  const openPrintConfirmation = () => {
    Alert.alert('Voucher Actions', 'Choose print action for this voucher.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Download PDF',
        onPress: () => {
          void handleDownloadPdf().catch(() => {
            Alert.alert('Download failed', 'Could not download voucher PDF.');
          });
        },
      },
      {
        text: 'Print',
        onPress: () => {
          void handlePrint().catch(() => {
            Alert.alert('Print failed', 'Could not open print dialog.');
          });
        },
      },
    ]);
  };

  return (
    <ScreenContainer>
      <AppHeader title="Voucher Detail" showBack onBackPress={() => router.back()} />

      {!voucher ? (
        <Text style={{ color: colors.mutedText }}>{t('history.empty')}</Text>
      ) : (
        <>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.mutedText }]}>Voucher ID</Text>
              <Text style={[styles.value, { color: colors.text }]}>#{voucher.id}</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.mutedText }]}>Customer</Text>
              <Text style={[styles.value, { color: colors.text }]}>{voucher.customerName}</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.mutedText }]}>Services / Products</Text>
              <Text style={[styles.value, { color: colors.text }]}>{voucher.serviceName}</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.mutedText }]}>Amount</Text>
              <Text style={[styles.value, { color: colors.text }]}>MMK {voucher.amount.toFixed(0)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.mutedText }]}>Note</Text>
              <Text style={[styles.value, { color: colors.text }]}>{voucher.note?.trim() || '-'}</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.mutedText }]}>Created At</Text>
              <Text style={[styles.value, { color: colors.text }]}>
                {new Date(voucher.createdAt).toLocaleString(language === 'my' ? 'my-MM' : 'en-US')}
              </Text>
            </View>
          </View>
          <CustomButton label="Print" onPress={openPrintConfirmation} style={styles.printButton} />
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  row: {
    gap: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
  },
  printButton: {
    marginTop: 12,
  },
});
