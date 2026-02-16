import * as SQLite from 'expo-sqlite';

import { DashboardSummary, InventoryItem, ServiceItem, Voucher } from '../types/models';

const db = SQLite.openDatabaseSync('salon-pos.db');

let initialized = false;

const seedServices = [
  { name: 'Hair Cut', category: 'hair', price: 10000 },
  { name: 'Hair Wash', category: 'hair', price: 6000 },
  { name: 'Piercing', category: 'beauty', price: 12000 },
];

const seedInventory = [
  { name: 'Herbal Shampoo', price: 8000, quantity: 20, unit: 'bottle', lowStockThreshold: 5 },
  { name: 'Argan Shampoo', price: 9500, quantity: 12, unit: 'bottle', lowStockThreshold: 4 },
];

async function hasColumn(table: string, column: string) {
  const rows = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${table})`);
  return rows.some((row) => row.name === column);
}

export async function initializeDatabase() {
  if (initialized) {
    return;
  }

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL DEFAULT 'other',
      price REAL NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS inventory_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      price REAL NOT NULL DEFAULT 0,
      quantity INTEGER NOT NULL DEFAULT 0,
      unit TEXT NOT NULL DEFAULT 'item',
      low_stock_threshold INTEGER NOT NULL DEFAULT 3
    );

    CREATE TABLE IF NOT EXISTS vouchers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL DEFAULT 'Walk-in',
      service_name TEXT NOT NULL,
      amount REAL NOT NULL,
      note TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  if (!(await hasColumn('services', 'category'))) {
    await db.execAsync(`ALTER TABLE services ADD COLUMN category TEXT NOT NULL DEFAULT 'other';`);
  }

  if (!(await hasColumn('inventory_items', 'price'))) {
    await db.execAsync(`ALTER TABLE inventory_items ADD COLUMN price REAL NOT NULL DEFAULT 0;`);
  }

  const existingServices = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM services');
  if ((existingServices?.count ?? 0) === 0) {
    for (const service of seedServices) {
      await db.runAsync('INSERT INTO services (name, category, price, is_active) VALUES (?, ?, ?, 1)', [
        service.name,
        service.category,
        service.price,
      ]);
    }
  }

  const existingInventory = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM inventory_items');
  if ((existingInventory?.count ?? 0) === 0) {
    for (const item of seedInventory) {
      await db.runAsync(
        'INSERT INTO inventory_items (name, price, quantity, unit, low_stock_threshold) VALUES (?, ?, ?, ?, ?)',
        [item.name, item.price, item.quantity, item.unit, item.lowStockThreshold],
      );
    }
  }

  initialized = true;
}

export async function createVoucher(input: {
  customerName?: string;
  serviceName: string;
  amount: number;
  note?: string;
}) {
  await db.runAsync(
    'INSERT INTO vouchers (customer_name, service_name, amount, note, created_at) VALUES (?, ?, ?, ?, ?)',
    [input.customerName?.trim() || 'Walk-in', input.serviceName, input.amount, input.note ?? null, new Date().toISOString()],
  );
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const voucherCountRow = await db.getFirstAsync<{ value: number }>('SELECT COUNT(*) as value FROM vouchers');
  const totalSalesRow = await db.getFirstAsync<{ value: number }>('SELECT COALESCE(SUM(amount), 0) as value FROM vouchers');
  const lowStockRow = await db.getFirstAsync<{ value: number }>(
    'SELECT COUNT(*) as value FROM inventory_items WHERE quantity <= low_stock_threshold',
  );

  return {
    voucherCount: voucherCountRow?.value ?? 0,
    totalSales: totalSalesRow?.value ?? 0,
    lowStockCount: lowStockRow?.value ?? 0,
  };
}

export async function listVouchers(search: string): Promise<Voucher[]> {
  const query = `%${search.trim()}%`;
  const rows = await db.getAllAsync<{
    id: number;
    customer_name: string;
    service_name: string;
    amount: number;
    note: string | null;
    created_at: string;
  }>(
    `
    SELECT id, customer_name, service_name, amount, note, created_at
    FROM vouchers
    WHERE customer_name LIKE ? OR service_name LIKE ?
    ORDER BY datetime(created_at) DESC
    `,
    [query, query],
  );

  return rows.map((row) => ({
    id: row.id,
    customerName: row.customer_name,
    serviceName: row.service_name,
    amount: row.amount,
    note: row.note,
    createdAt: row.created_at,
  }));
}

export async function getVoucherById(id: number): Promise<Voucher | null> {
  const row = await db.getFirstAsync<{
    id: number;
    customer_name: string;
    service_name: string;
    amount: number;
    note: string | null;
    created_at: string;
  }>(
    `
    SELECT id, customer_name, service_name, amount, note, created_at
    FROM vouchers
    WHERE id = ?
    LIMIT 1
    `,
    [id],
  );

  if (!row) {
    return null;
  }

  return {
    id: row.id,
    customerName: row.customer_name,
    serviceName: row.service_name,
    amount: row.amount,
    note: row.note,
    createdAt: row.created_at,
  };
}

export async function listServices(): Promise<ServiceItem[]> {
  const rows = await db.getAllAsync<{
    id: number;
    name: string;
    category: string;
    price: number;
    is_active: number;
  }>('SELECT id, name, category, price, is_active FROM services ORDER BY name ASC');

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    isActive: row.is_active,
  }));
}

export async function addService(input: { name: string; category: string; price: number }) {
  await db.runAsync('INSERT INTO services (name, category, price, is_active) VALUES (?, ?, ?, 1)', [
    input.name,
    input.category,
    input.price,
  ]);
}

export async function updateService(input: { id: number; name: string; category: string; price: number }) {
  await db.runAsync('UPDATE services SET name = ?, category = ?, price = ? WHERE id = ?', [
    input.name,
    input.category,
    input.price,
    input.id,
  ]);
}

export async function deleteService(id: number) {
  await db.runAsync('DELETE FROM services WHERE id = ?', [id]);
}

export async function listInventory(): Promise<InventoryItem[]> {
  const rows = await db.getAllAsync<{
    id: number;
    name: string;
    price: number;
    quantity: number;
    unit: string;
    low_stock_threshold: number;
  }>('SELECT id, name, price, quantity, unit, low_stock_threshold FROM inventory_items ORDER BY name ASC');

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    price: row.price,
    quantity: row.quantity,
    unit: row.unit,
    lowStockThreshold: row.low_stock_threshold,
  }));
}

export async function addInventoryItem(input: { name: string; price: number; quantity: number }) {
  await db.runAsync(
    'INSERT INTO inventory_items (name, price, quantity, unit, low_stock_threshold) VALUES (?, ?, ?, ?, ?)',
    [input.name, input.price, input.quantity, 'item', 0],
  );
}

export async function updateInventoryItem(input: { id: number; name: string; price: number; quantity: number }) {
  await db.runAsync('UPDATE inventory_items SET name = ?, price = ?, quantity = ? WHERE id = ?', [
    input.name,
    input.price,
    input.quantity,
    input.id,
  ]);
}

export async function deleteInventoryItem(id: number) {
  await db.runAsync('DELETE FROM inventory_items WHERE id = ?', [id]);
}

export async function getVouchersBetween(startDate: string, endDate: string): Promise<Voucher[]> {
  const rows = await db.getAllAsync<{
    id: number;
    customer_name: string;
    service_name: string;
    amount: number;
    note: string | null;
    created_at: string;
  }>(
    `
    SELECT id, customer_name, service_name, amount, note, created_at
    FROM vouchers
    WHERE datetime(created_at) BETWEEN datetime(?) AND datetime(?)
    ORDER BY datetime(created_at) DESC
    `,
    [startDate, endDate],
  );

  return rows.map((row) => ({
    id: row.id,
    customerName: row.customer_name,
    serviceName: row.service_name,
    amount: row.amount,
    note: row.note,
    createdAt: row.created_at,
  }));
}
