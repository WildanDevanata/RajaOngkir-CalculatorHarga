// ============================================================
// app/api/rajaongkir/city/route.ts
// GET /api/rajaongkir/city?province=ID
// Mengembalikan daftar kota berdasarkan province_id
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { getCities } from "@/app/lib/rajaongkir";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const provinceId = searchParams.get("province");

  // Validasi query param wajib
  if (!provinceId) {
    return NextResponse.json(
      { success: false, error: "Parameter 'province' wajib diisi" },
      { status: 400 }
    );
  }

  // Validasi format province_id (harus angka)
  if (!/^\d+$/.test(provinceId)) {
    return NextResponse.json(
      { success: false, error: "Format province_id tidak valid" },
      { status: 400 }
    );
  }

  try {
    const cities = await getCities(provinceId);

    return NextResponse.json(
      { success: true, data: cities },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    console.error(`[API /city?province=${provinceId}] Error:`, error);

    const message =
      error instanceof Error ? error.message : "Gagal mengambil data kota";

    if (message.includes("abort") || message.includes("timeout")) {
      return NextResponse.json(
        { success: false, error: "Request timeout. Coba lagi beberapa saat." },
        { status: 504 }
      );
    }

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
