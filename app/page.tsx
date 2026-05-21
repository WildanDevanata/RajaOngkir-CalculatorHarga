import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full text-center flex flex-col items-center gap-6">

        {/* Icon toko */}
        <div className="w-16 h-16 rounded-2xl bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-200">
          <span className="text-3xl">🛍️</span>
        </div>

        {/* Judul */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-extrabold text-stone-800 tracking-tight">
            Toko Online
          </h1>

          <p className="text-stone-500 text-sm leading-relaxed">
            Pengiriman ke seluruh Indonesia dengan JNE, TIKI, dan POS Indonesia.
            Cek ongkir realtime sebelum checkout.
          </p>
        </div>

        {/* Button */}
        <Link
          href="/checkout"
          className="
            inline-flex items-center gap-2 h-12 px-8 rounded-xl
            bg-stone-800 text-white font-bold text-sm tracking-wide
            hover:bg-stone-700 active:bg-stone-900
            transition-all duration-150 shadow-sm
          "
        >
          <span>Lanjut ke Checkout</span>

          <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        {/* Footer info */}
        <div className="flex items-center gap-6 text-xs text-stone-400">
          <span>🔒 Pembayaran aman</span>
          <span>🚚 Ongkir realtime</span>
          <span>📦 Semua kurir</span>
        </div>
      </div>
    </main>
  );
}