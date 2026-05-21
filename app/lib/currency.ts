// ============================================================
// lib/currency.ts
// Helper untuk format mata uang Rupiah
// ============================================================

/**
 * Format angka ke format Rupiah Indonesia
 * @example formatRupiah(15000) => "Rp 15.000"
 * @example formatRupiah(150000) => "Rp 150.000"
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Parse string Rupiah kembali ke number
 * @example parseRupiah("Rp 15.000") => 15000
 */
export function parseRupiah(rupiahString: string): number {
  return parseInt(rupiahString.replace(/[^0-9]/g, ""), 10) || 0;
}

/**
 * Format berat dari gram ke tampilan yang lebih readable
 * @example formatWeight(1500) => "1,5 kg"
 * @example formatWeight(500) => "500 gr"
 */
export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toLocaleString("id-ID")} kg`;
  }
  return `${grams} gr`;
}
