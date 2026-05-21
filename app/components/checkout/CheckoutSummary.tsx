"use client";
// ============================================================
// components/checkout/CheckoutSummary.tsx
// Ringkasan pesanan dengan auto-update total
// ============================================================

import type { CartItem, SelectedShipping } from "@/app/lib/types";
import { formatRupiah, formatWeight } from "@/app/lib/currency";

type Props = {
  items: CartItem[];
  subtotal: number;
  totalWeight: number;
  selectedShipping: SelectedShipping | null;
  onCheckout: () => void;
  isLoading?: boolean;
};

export default function CheckoutSummary({
  items,
  subtotal,
  totalWeight,
  selectedShipping,
  onCheckout,
  isLoading = false,
}: Props) {
  const shippingCost = selectedShipping?.cost ?? 0;
  const total = subtotal + shippingCost;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-stone-100 bg-stone-50">
        <h2 className="text-base font-bold text-stone-800">Ringkasan Pesanan</h2>
      </div>

      <div className="px-6 py-5 flex flex-col gap-4">
        {/* Daftar item */}
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-start">
              <div className="flex flex-col">
                <span className="text-sm text-stone-700 font-medium">{item.name}</span>
                <span className="text-xs text-stone-400">
                  {item.quantity} × {formatRupiah(item.price)}
                </span>
              </div>
              <span className="text-sm font-semibold text-stone-800">
                {formatRupiah(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <hr className="border-stone-100" />

        {/* Berat total */}
        <div className="flex justify-between text-sm text-stone-500">
          <span>Total berat</span>
          <span>{formatWeight(totalWeight)}</span>
        </div>

        {/* Subtotal */}
        <div className="flex justify-between text-sm">
          <span className="text-stone-600">Subtotal</span>
          <span className="font-semibold text-stone-800">{formatRupiah(subtotal)}</span>
        </div>

        {/* Ongkir */}
        <div className="flex justify-between text-sm">
          <div className="flex flex-col">
            <span className="text-stone-600">Ongkos kirim</span>
            {selectedShipping && (
              <span className="text-xs text-stone-400">
                {selectedShipping.courierName} {selectedShipping.service} · Est. {selectedShipping.etd} hari
              </span>
            )}
          </div>
          <span
            className={`font-semibold ${
              selectedShipping ? "text-stone-800" : "text-stone-300"
            }`}
          >
            {selectedShipping ? formatRupiah(shippingCost) : "Belum dipilih"}
          </span>
        </div>

        <hr className="border-stone-200 border-dashed" />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="font-bold text-stone-800">Total Pembayaran</span>
          <div className="flex flex-col items-end">
            <span className="text-xl font-extrabold text-amber-600">
              {formatRupiah(total)}
            </span>
            {!selectedShipping && (
              <span className="text-xs text-stone-400">Belum termasuk ongkir</span>
            )}
          </div>
        </div>

        {/* Tombol Checkout */}
        <button
          type="button"
          onClick={onCheckout}
          disabled={!selectedShipping || isLoading}
          className="
            w-full h-12 rounded-xl font-bold text-sm tracking-wide
            bg-amber-400 text-stone-900
            hover:bg-amber-500 active:bg-amber-600
            disabled:bg-stone-200 disabled:text-stone-400 disabled:cursor-not-allowed
            transition-all duration-150 shadow-sm
            focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2
          "
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              Memproses...
            </span>
          ) : !selectedShipping ? (
            "Pilih Layanan Pengiriman"
          ) : (
            `Bayar ${formatRupiah(total)}`
          )}
        </button>

        <p className="text-center text-xs text-stone-400">
          🔒 Pembayaran aman & terenkripsi
        </p>
      </div>
    </div>
  );
}
