import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import DropDownPicker from 'react-native-dropdown-picker';

import { AppHeader, CustomButton } from '../components/composite';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { createVoucher, listInventory, listServices } from '../db/database';
import { InventoryItem, ServiceItem } from '../types/models';
import {
  Input,
  InputField,
  Pressable,
  Text,
  View,
} from '@/src/components/ui';

export function CreateVoucherScreen() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [products, setProducts] = useState<InventoryItem[]>([]);

  const [selectedServiceIds, setSelectedServiceIds] = useState<number[]>([]);
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [note, setNote] = useState('');

  const { t, colors } = useAppPreferences();
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      const [allServices, allProducts] = await Promise.all([listServices(), listInventory()]);
      setServices(allServices.filter((item) => item.isActive === 1));
      setProducts(allProducts);
    }

    void loadData();
  }, []);

  const serviceOptions = useMemo(
    () =>
      services.map((item) => ({
        label: `${item.name} (MMK ${item.price.toFixed(0)})`,
        value: item.id,
      })),
    [services],
  );

  const productOptions = useMemo(
    () =>
      products.map((item) => ({
        label: `${item.name} (MMK ${item.price.toFixed(0)})`,
        value: item.id,
      })),
    [products],
  );

  const selectedServices = useMemo(
    () => services.filter((item) => selectedServiceIds.includes(item.id)),
    [selectedServiceIds, services],
  );
  const selectedProducts = useMemo(
    () => products.filter((item) => selectedProductIds.includes(item.id)),
    [selectedProductIds, products],
  );

  const totalAmount = useMemo(() => {
    const serviceTotal = selectedServices.reduce((sum, item) => sum + item.price, 0);
    const productTotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);
    return serviceTotal + productTotal;
  }, [selectedProducts, selectedServices]);

  const removeTempService = (id: number) => {
    setSelectedServiceIds((prev) => prev.filter((item) => item !== id));
  };

  const removeTempProduct = (id: number) => {
    setSelectedProductIds((prev) => prev.filter((item) => item !== id));
  };

  const createVoucherPdf = async () => {
    const serviceLines = selectedServices.map((item) => `<li>${item.name} - MMK ${item.price.toFixed(0)}</li>`).join('');
    const productLines = selectedProducts.map((item) => `<li>${item.name} - MMK ${item.price.toFixed(0)}</li>`).join('');

    const html = `
      <html>
        <body style="font-family: Arial; padding: 20px;">
          <h2>Salon Voucher</h2>
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
          <h3>Services</h3>
          <ul>${serviceLines || '<li>-</li>'}</ul>
          <h3>Products</h3>
          <ul>${productLines || '<li>-</li>'}</ul>
          <p><strong>Note:</strong> ${note || '-'}</p>
          <h2>Total: MMK ${totalAmount.toFixed(0)}</h2>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'Download Voucher PDF' });
    }
  };

  const handleCreateVoucher = async () => {
    if (selectedServices.length === 0 && selectedProducts.length === 0) {
      Alert.alert(t('home.invalidVoucherTitle'), 'Please select at least one service or product item.');
      return;
    }

    const serviceLabel = selectedServices.map((item) => item.name).join(', ');
    const productLabel = selectedProducts.map((item) => item.name).join(', ');

    await createVoucher({
      serviceName: [serviceLabel, productLabel].filter(Boolean).join(' + '),
      amount: totalAmount,
      note: note.trim() || undefined,
    });

    Alert.alert(t('home.saveSuccessTitle'), t('home.saveSuccessBody'), [
      {
        text: 'Ok',
        onPress: () => router.back(),
      },
      {
        text: 'Print',
        onPress: () => {
          void createVoucherPdf()
            .catch(() => {
              Alert.alert('Print failed', 'Voucher is saved, but PDF download failed.');
            })
            .finally(() => router.back());
        },
      },
    ]);
  };

  return (
    <ScreenContainer>
      <AppHeader title={t('home.createVoucher')} showBack onBackPress={() => router.back()} />

      <Text style={[styles.label, { color: colors.text }]}>Services</Text>
      <View style={styles.dropdownWrap}>
        <DropDownPicker<number>
          open={serviceDropdownOpen}
          setOpen={setServiceDropdownOpen}
          value={selectedServiceIds}
          setValue={setSelectedServiceIds}
          items={serviceOptions}
          setItems={() => {}}
          multiple
          searchable
          listMode="MODAL"
          mode="BADGE"
          placeholder="Select services"
          searchPlaceholder="Search services..."
          modalTitle="Select Services"
          closeAfterSelecting={false}
          min={0}
          max={50}
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropdownContainer}
          modalContentContainerStyle={styles.dropdownModalContent}
          badgeStyle={styles.badge}
          badgeTextStyle={styles.badgeText}
          textStyle={{ color: colors.text }}
        />
      </View>

      {selectedServiceIds.length > 0 ? (
        <View style={styles.chipsRow}>
          {services
            .filter((item) => selectedServiceIds.includes(item.id))
            .map((item) => (
            <Pressable
              key={item.id}
              style={[styles.chip, { borderColor: colors.border, backgroundColor: colors.card }]}
              onPress={() => removeTempService(item.id)}
            >
              <Text style={{ color: colors.text, fontSize: 12 }}>{item.name} x</Text>
            </Pressable>
            ))}
        </View>
      ) : null}

      <Text style={[styles.label, { color: colors.text }]}>Product Items</Text>
      <View style={styles.dropdownWrap}>
        <DropDownPicker<number>
          open={productDropdownOpen}
          setOpen={setProductDropdownOpen}
          value={selectedProductIds}
          setValue={setSelectedProductIds}
          items={productOptions}
          setItems={() => {}}
          multiple
          searchable
          listMode="MODAL"
          mode="BADGE"
          placeholder="Select product items"
          searchPlaceholder="Search products..."
          modalTitle="Select Product Items"
          closeAfterSelecting={false}
          min={0}
          max={50}
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropdownContainer}
          modalContentContainerStyle={styles.dropdownModalContent}
          badgeStyle={styles.badge}
          badgeTextStyle={styles.badgeText}
          textStyle={{ color: colors.text }}
        />
      </View>

      {selectedProductIds.length > 0 ? (
        <View style={styles.chipsRow}>
          {products
            .filter((item) => selectedProductIds.includes(item.id))
            .map((item) => (
            <Pressable
              key={item.id}
              style={[styles.chip, { borderColor: colors.border, backgroundColor: colors.card }]}
              onPress={() => removeTempProduct(item.id)}
            >
              <Text style={{ color: colors.text, fontSize: 12 }}>{item.name} x</Text>
            </Pressable>
            ))}
        </View>
      ) : null}

      <Text style={[styles.total, { color: colors.text }]}>Total: MMK {totalAmount.toFixed(0)}</Text>

      <Input size="md" variant="outline" style={styles.noteInput}>
        <InputField
          placeholder={t('home.note')}
          value={note}
          onChangeText={setNote}
          multiline
          style={{ color: colors.text, minHeight: 72, textAlignVertical: 'top' }}
        />
      </Input>

      <View style={styles.saveWrap}>
        <CustomButton label={t('common.save')} onPress={() => void handleCreateVoucher()} style={styles.saveBtn} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  label: {
    fontWeight: '600',
    marginBottom: 6,
  },
  searchInput: {
    marginBottom: 8,
  },
  dropdownWrap: {
    marginBottom: 8,
  },
  dropdown: {
    borderColor: '#cbd5e1',
    borderRadius: 10,
    minHeight: 44,
  },
  dropdownContainer: {
    borderColor: '#cbd5e1',
  },
  dropdownModalContent: {
    backgroundColor: '#ffffff',
  },
  badge: {
    backgroundColor: '#0ea5e9',
  },
  badgeText: {
    color: '#ffffff',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  total: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  noteInput: {
    marginBottom: 10,
  },
  saveBtn: {
    width: '100%',
  },
  saveWrap: {
    marginTop: 'auto',
    paddingTop: 12,
  },
});
