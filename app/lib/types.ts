// ============================================================
// lib/types.ts
// Semua TypeScript types untuk sistem ongkir RajaOngkir
// ============================================================

// --- Entitas Data ---

export type Province = {
  id: number;
  name: string;
};

export type City = {
  id: number;
  name: string;
};

export type Courier = "jne" | "tiki" | "pos" | "sicepat" | "anteraja";

export type ShippingCostDetail = {
  value: number;       // Harga ongkir (Rupiah)
  etd: string;         // Estimasi hari pengiriman
  note: string;        // Catatan tambahan
};

export type ShippingService = {
  service: string;     // Kode layanan (misal: REG, YES, OKE)
  description: string; // Nama lengkap layanan
  cost: ShippingCostDetail[];
};

export type CourierResult = {
  name: string;
  code: string;
  service: string;
  description: string;
  cost: number;
  etd: string;
};

export type SelectedShipping = {
  courier: string;
  courierName: string;
  service: string;
  description: string;
  cost: number;
  etd: string;
};

// --- Request/Response API ---

export type CostRequest = {
  origin: string;      // city_id asal (default: kota seller)
  destination: string; // city_id tujuan
  weight: number;      // berat dalam gram
  courier: Courier;
};

export type RajaOngkirResponse<T> = {
  rajaongkir: {
    query?: Record<string, unknown>;
    status: {
      code: number;
      description: string;
    };
    results: T;
  };
};

export type CostResponse = RajaOngkirResponse<CourierResult[]>;
export type ProvinceResponse = RajaOngkirResponse<Province[]>;
export type CityResponse = RajaOngkirResponse<City[]>;

// --- State Checkout ---

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  weight: number; // gram per item
};

export type CheckoutState = {
  items: CartItem[];
  totalWeight: number;     // gram
  subtotal: number;        // Rupiah
  shippingCost: number;    // Rupiah
  total: number;           // Rupiah
  selectedShipping: SelectedShipping | null;
};

// --- UI State ---

export type LoadingState = {
  provinces: boolean;
  cities: boolean;
  cost: boolean;
};

export type ErrorState = {
  provinces: string | null;
  cities: string | null;
  cost: string | null;
};

export type ShippingFormData = {
  provinceId: string;
  provinceName: string;
  cityId: string;
  cityName: string;
  courier: Courier | "";
};
