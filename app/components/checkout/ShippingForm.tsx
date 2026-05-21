"use client";
// ============================================================
// components/checkout/ShippingForm.tsx
// Komponen utama untuk form pengiriman + cek ongkir
// Mengorkestrasi AddressSelect, CourierSelect, dan OngkirResult
// ============================================================

import { useState, useCallback, useMemo } from "react";
import AddressSelect from "./AddressSelect";
import CourierSelect from "./CourierSelect";
import OngkirResult from "./OngkirResult";
import type {
  Courier,
  CourierResult,
  ShippingFormData,
  LoadingState,
  ErrorState,
  SelectedShipping,
} from "@/app/lib/types";
import { formatWeight } from "@/app/lib/currency";

type Props = {
  totalWeight: number;
  onShippingSelect: (shipping: SelectedShipping | null) => void;
  selectedShipping: SelectedShipping | null;
};

// Toast sederhana (bisa diganti react-hot-toast / sonner)
function Toast({
  message,
  type,
  onDismiss,
}: {
  message: string;
  type: "error" | "success";
  onDismiss: () => void;
}) {
  return (
    <div
      className={`
        fixed bottom-5 left-1/2 -translate-x-1/2 z-50
        flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium
        animate-in slide-in-from-bottom-4 duration-300
        ${type === "error" ? "bg-red-50 text-red-700 border border-red-200" : "bg-green-50 text-green-700 border border-green-200"}
      `}
    >
      <span>{message}</span>
      <button
        onClick={onDismiss}
        className="opacity-60 hover:opacity-100 transition-opacity"
        aria-label="Tutup"
      >
        ✕
      </button>
    </div>
  );
}

// State awal form
const INITIAL_FORM: ShippingFormData = {
  provinceId: "",
  provinceName: "",
  cityId: "",
  cityName: "",
  courier: "",
};

const INITIAL_LOADING: LoadingState = {
  provinces: false,
  cities: false,
  cost: false,
};

const INITIAL_ERRORS: ErrorState = {
  provinces: null,
  cities: null,
  cost: null,
};

export default function ShippingForm({
  totalWeight,
  onShippingSelect,
  selectedShipping,
}: Props) {
  const [formData, setFormData] = useState<ShippingFormData>(INITIAL_FORM);
  const [loading, setLoading] = useState<LoadingState>(INITIAL_LOADING);
  const [errors, setErrors] = useState<ErrorState>(INITIAL_ERRORS);
  const [ongkirResults, setOngkirResults] = useState<CourierResult[]>([]);
  const [toast, setToast] = useState<{ message: string; type: "error" | "success" } | null>(null);

  // Helper update loading state
  const handleLoadingChange = useCallback(
    (key: keyof LoadingState, val: boolean) =>
      setLoading((prev) => ({ ...prev, [key]: val })),
    []
  );

  // Helper update error state
  const handleErrorChange = useCallback(
    (key: keyof ErrorState, val: string | null) =>
      setErrors((prev) => ({ ...prev, [key]: val })),
    []
  );

  // Validasi form sebelum cek ongkir
  const validation = useMemo(() => {
    const errs: string[] = [];
    if (!formData.provinceId) errs.push("Provinsi tujuan wajib dipilih");
    if (!formData.cityId) errs.push("Kota/Kabupaten tujuan wajib dipilih");
    if (!formData.courier) errs.push("Kurir pengiriman wajib dipilih");
    if (totalWeight <= 0) errs.push("Berat barang harus lebih dari 0");
    return errs;
  }, [formData, totalWeight]);

  const isFormValid = validation.length === 0;

  // Handler form change dari child components
  const handleFormChange = useCallback((data: Partial<ShippingFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
    // Reset hasil ongkir saat ada perubahan form
    setOngkirResults([]);
    onShippingSelect(null);
  }, [onShippingSelect]);

  // Handler cek ongkir
  const handleCekOngkir = async () => {
    if (!isFormValid) {
      setToast({ message: validation[0], type: "error" });
      return;
    }

    handleLoadingChange("cost", true);
    handleErrorChange("cost", null);
    setOngkirResults([]);
    onShippingSelect(null);

    try {
      const res = await fetch("/api/rajaongkir/cost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: formData.cityId,
          weight: totalWeight,
          courier: formData.courier,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Gagal mengambil data ongkos kirim");
      }

      const results: CourierResult[] = json.data;

      // Cek apakah ada layanan yang tersedia
      const hasServices = results.length > 0;
      if (!hasServices) {
        setToast({
          message: "Tidak ada layanan tersedia untuk rute dan kurir ini",
          type: "error",
        });
        return;
      }

      setOngkirResults(results);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan";
      handleErrorChange("cost", msg);
      setToast({ message: msg, type: "error" });
    } finally {
      handleLoadingChange("cost", false);
    }
  };

  const anyLoading = Object.values(loading).some(Boolean);

  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-stone-100 bg-stone-50">
        <h2 className="text-base font-bold text-stone-800">Detail Pengiriman</h2>
        <p className="text-xs text-stone-400 mt-0.5">
          Total berat:{" "}
          <span className="font-semibold text-stone-600">
            {formatWeight(totalWeight)}
          </span>
        </p>
      </div>

      <div className="px-6 py-5 flex flex-col gap-6">
        {/* Alamat */}
        <AddressSelect
          formData={formData}
          onChange={handleFormChange}
          loading={loading}
          errors={errors}
          onLoadingChange={handleLoadingChange}
          onErrorChange={handleErrorChange}
        />

        {/* Kurir */}
        <CourierSelect
          selected={formData.courier}
          onChange={(courier: Courier) => handleFormChange({ courier })}
          disabled={anyLoading}
        />

        {/* Error validasi inline */}
        {errors.cost && (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">
            <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 16 16">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="flex flex-col gap-1">
              <span>{errors.cost}</span>
              <button
                type="button"
                onClick={handleCekOngkir}
                className="text-xs text-red-700 underline hover:text-red-900 font-medium w-fit"
              >
                Coba lagi
              </button>
            </div>
          </div>
        )}

        {/* Tombol Cek Ongkir */}
        <button
          type="button"
          onClick={handleCekOngkir}
          disabled={anyLoading || !isFormValid}
          className="
            w-full h-11 rounded-xl font-bold text-sm tracking-wide
            bg-stone-800 text-white
            hover:bg-stone-700 active:bg-stone-900
            disabled:bg-stone-200 disabled:text-stone-400 disabled:cursor-not-allowed
            transition-all duration-150 shadow-sm
            focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2
          "
        >
          {loading.cost ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              Menghitung ongkir...
            </span>
          ) : (
            "🔍 Cek Ongkir"
          )}
        </button>

        {/* Hasil ongkir */}
        <OngkirResult
          results={ongkirResults}
          selected={selectedShipping}
          onSelect={onShippingSelect}
          loading={loading.cost}
        />
      </div>

      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  );
}
