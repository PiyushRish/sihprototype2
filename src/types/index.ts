export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  location?: {
    lat: number;
    lng: number;
  };
}

export type UserRole =
  | 'farmer'
  | 'fpo'
  | 'aggregator'
  | 'processor'
  | 'exporter'
  | 'speculator'
  | 'broker'
  | 'warehouse'
  | 'assayer'
  | 'bank'
  | 'regulator'
  | 'analytics'
  | 'platform';

export interface Contract {
  id: string;
  type: 'forward' | 'futures' | 'options';
  crop: string;
  quantity: number;
  lockedPrice: number;
  deliveryDate: string;
  status: 'active' | 'settled' | 'expired';
  blockchainHash?: string;
}

export interface PriceForecast {
  crop: string;
  currentPrice: number;
  forecastPrice: number;
  volatility: number;
  confidence: number;
  trend: 'up' | 'down' | 'stable';
}

export interface WarehouseReceipt {
  id: string;
  warehouseId: string;
  quantity: number;
  quality: string;
  storageFee: number;
  status: string;
  blockchainHash?: string;
}

