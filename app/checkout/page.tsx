"use client";
// ============================================================
// app/checkout/page.tsx
// Halaman utama checkout — menggabungkan ShippingForm + CheckoutSummary
// ============================================================

import { useState, useMemo } from "react";
import ShippingForm from "@/app/components/checkout/ShippingForm";
import CheckoutSummary from "@/app/components/checkout/CheckoutSummary";
import type { CartItem, SelectedShipping } from "@/app/lib/types";

// ============================================================
// MOCK DATA — Ganti dengan data cart dari context/store Anda
// ============================================================
const MOCK_CART: CartItem[] = [
  {
    id: "item-1",
    name: "Sepatu Running Pria",
    price: 450_000,
    quantity: 1,
    weight: 800, // gram
  },
  {
    id: "item-2",
    name: "Kaos Olahraga",
    price: 120_000,
    quantity: 2,
    weight: 200, // gram per item
  },
  {
    id: "item-3",
    name: "Celana Training",
    price: 200_000,
    quantity: 1,
    weight: 400, // gram
  },
];

export default function CheckoutPage() {
  const [selectedShipping, setSelectedShipping] = useState<SelectedShipping | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Kalkulasi dari cart
  const { subtotal, totalWeight } = useMemo(() => {
    const subtotal = MOCK_CART.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    const totalWeight = MOCK_CART.reduce(
      (acc, item) => acc + item.weight * item.quantity,
      0
    );
    return { subtotal, totalWeight };
  }, []);

  // Handler checkout (integrasi Midtrans/payment gateway di sini)
  const handleCheckout = async () => {
    if (!selectedShipping) return;

    setIsProcessing(true);
    try {
      // TODO: Panggil API pembayaran Anda di sini
      // Contoh: await createOrder({ items: MOCK_CART, shipping: selectedShipping })
      await new Promise((resolve) => setTimeout(resolve, 2000)); // simulasi
      alert(`Pesanan berhasil!\nOngkir: ${selectedShipping.courierName} ${selectedShipping.service}`);
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Gagal memproses pembayaran. Silakan coba lagi.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Topbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-stone-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="p-2 rounded-lg hover:bg-stone-100 transition-colors"
              onClick={() => window.history.back()}
              aria-label="Kembali"
            >
              <svg className="w-5 h-5 text-stone-600" fill="none" viewBox="0 0 24 24">
                <path
                  d="M15 19l-7-7 7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <h1 className="text-base font-bold text-stone-800">Checkout</h1>
          </div>
          <span className="text-xs text-stone-400">
            {MOCK_CART.length} produk
          </span>
        </div>
      </header>

      {/* Konten */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Kolom kiri — form pengiriman (2/3 lebar di desktop) */}
          <div className="lg:col-span-2">
            <ShippingForm
              totalWeight={totalWeight}
              onShippingSelect={setSelectedShipping}
              selectedShipping={selectedShipping}
            />
          </div>

          {/* Kolom kanan — ringkasan pesanan (1/3 lebar di desktop) */}
          <div className="lg:col-span-1">
            {/* Sticky di desktop */}
            <div className="lg:sticky lg:top-20">
              <CheckoutSummary
                items={MOCK_CART}
                subtotal={subtotal}
                totalWeight={totalWeight}
                selectedShipping={selectedShipping}
                onCheckout={handleCheckout}
                isLoading={isProcessing}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
