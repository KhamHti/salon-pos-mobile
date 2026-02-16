export type Voucher = {
  id: number;
  customerName: string;
  serviceName: string;
  amount: number;
  note: string | null;
  createdAt: string;
};

export type ServiceItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  isActive: number;
};

export type InventoryItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  lowStockThreshold: number;
};

export type DashboardSummary = {
  voucherCount: number;
  totalSales: number;
  lowStockCount: number;
};
