import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, Modal, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppHeader, CustomButton } from '../components/composite';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { addInventoryItem, deleteInventoryItem, listInventory, updateInventoryItem } from '../db/database';
import { InventoryItem } from '../types/models';

export function InventoryManagementScreen() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const router = useRouter();
  const { colors } = useAppPreferences();

  const load = useCallback(async () => {
    const rows = await listInventory();
    setItems(rows);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) {
      return items;
    }
    return items.filter((item) => item.name.toLowerCase().includes(keyword));
  }, [items, search]);

  const openCreateModal = () => {
    setEditingId(null);
    setName('');
    setPrice('');
    setQuantity('');
    setModalOpen(true);
  };

  const openEditModal = (item: InventoryItem) => {
    setEditingId(item.id);
    setName(item.name);
    setPrice(String(item.price));
    setQuantity(String(item.quantity));
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
  };

  const handleSave = async () => {
    const parsedPrice = Number(price);
    const parsedQuantity = Number(quantity);

    if (!name.trim() || Number.isNaN(parsedPrice) || parsedPrice < 0 || Number.isNaN(parsedQuantity) || parsedQuantity < 0) {
      Alert.alert('Invalid input', 'Please enter product name, price and item amount.');
      return;
    }

    try {
      if (editingId) {
        await updateInventoryItem({ id: editingId, name: name.trim(), price: parsedPrice, quantity: parsedQuantity });
      } else {
        await addInventoryItem({ name: name.trim(), price: parsedPrice, quantity: parsedQuantity });
      }
      closeModal();
      await load();
    } catch {
      Alert.alert('Unable to save', 'Product may already exist.');
    }
  };

  const handleDelete = async (id: number) => {
    await deleteInventoryItem(id);
    await load();
  };

  return (
    <ScreenContainer>
      <AppHeader title="Inventory Management" showBack onBackPress={() => router.back()} />

      <View style={styles.topBar}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search products"
          placeholderTextColor={colors.mutedText}
          style={[styles.searchInput, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
        />
        <CustomButton label="Create" onPress={openCreateModal} style={styles.createBtn} />
      </View>

      <View style={styles.list}>
        {filtered.map((item) => (
          <View key={item.id} style={[styles.row, { borderColor: colors.border, backgroundColor: colors.card }]}> 
            <View style={styles.rowInfo}>
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.meta, { color: colors.mutedText }]}>ID: {item.id}</Text>
              <Text style={[styles.meta, { color: colors.mutedText }]}>Price: MMK {item.price.toFixed(0)}</Text>
              <Text style={[styles.meta, { color: colors.mutedText }]}>Item amount: {item.quantity}</Text>
            </View>
            <View style={styles.actions}>
              <CustomButton label="Edit" onPress={() => openEditModal(item)} size="sm" variant="outline" style={styles.actionBtn} />
              <CustomButton
                label="Delete"
                onPress={() => void handleDelete(item.id)}
                size="sm"
                variant="outline"
                action="negative"
                style={styles.actionBtn}
                textColor="#ef4444"
                borderColor="#ef4444"
              />
            </View>
          </View>
        ))}
      </View>

      <Modal visible={modalOpen} animationType="slide" transparent onRequestClose={closeModal}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalBody, { backgroundColor: colors.card }]}> 
            <Text style={[styles.modalTitle, { color: colors.text }]}>{editingId ? 'Edit Product' : 'Create Product'}</Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Product name"
              placeholderTextColor={colors.mutedText}
              style={[styles.input, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
            />
            <TextInput
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              placeholder="Price"
              placeholderTextColor={colors.mutedText}
              style={[styles.input, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
            />
            <TextInput
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
              placeholder="Item amount"
              placeholderTextColor={colors.mutedText}
              style={[styles.input, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
            />

            <View style={styles.modalActions}>
              <CustomButton label="Cancel" variant="outline" action="secondary" onPress={closeModal} size="sm" style={styles.cancelBtn} />
              <CustomButton label="Ok" onPress={() => void handleSave()} size="sm" style={styles.saveBtn} />
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  createBtn: {
    paddingHorizontal: 14,
  },
  list: {
    gap: 10,
  },
  row: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  rowInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
  },
  meta: {
    marginTop: 2,
  },
  actions: {
    justifyContent: 'center',
    gap: 8,
  },
  actionBtn: {
    minWidth: 96,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
  },
  modalBody: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 8,
  },
  cancelBtn: {
    minWidth: 104,
  },
  saveBtn: {
    minWidth: 92,
  },
});
