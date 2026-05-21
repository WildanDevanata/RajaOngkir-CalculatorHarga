// ============================================================
// app/api/rajaongkir/province/route.ts
// GET /api/rajaongkir/province
// Mengembalikan daftar provinsi dari RajaOngkir
// API key TIDAK pernah terekspos ke frontend
// ============================================================

import { NextResponse } from "next/server";
import { getProvinces } from "@/app/lib/rajaongkir";

export async function GET() {
  try {
    const provinces = await getProvinces();

    return NextResponse.json(
      { success: true, data: provinces },
      {
        status: 200,
        headers: {
          // Cache di browser 1 jam, di CDN 1 jam
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    console.error("[API /province] Error:", error);

    const message =
      error instanceof Error ? error.message : "Gagal mengambil data provinsi";

    // Handling timeout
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
