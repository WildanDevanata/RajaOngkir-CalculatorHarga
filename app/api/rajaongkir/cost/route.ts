// ============================================================
// app/api/rajaongkir/cost/route.ts
// POST /api/rajaongkir/cost
// ============================================================

import {
  NextRequest,
  NextResponse,
} from "next/server";

import { calculateCost } from "@/app/lib/rajaongkir";

import type {
  Courier,
} from "@/app/lib/types";

// ============================================================
// SELLER ORIGIN
// ============================================================

// Contoh:
// 501 = Kota Semarang
// 114 = Kota Bandung
// 39  = Jakarta Pusat

const ORIGIN_CITY_ID =
  process.env.ORIGIN_CITY_ID || "501";

// ============================================================
// VALID COURIERS
// ============================================================

const VALID_COURIERS: Courier[] = [
  "jne",
  "tiki",
  "pos",
  "sicepat",
  "anteraja",
];

// ============================================================
// POST
// ============================================================

export async function POST(
  request: NextRequest
) {
  let body: unknown;

  // ==========================================================
  // PARSE BODY
  // ==========================================================

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error:
          "Body request harus JSON",
      },
      { status: 400 }
    );
  }

  const {
    destination,
    weight,
    courier,
  } = body as {
    destination?: string;

    weight?: number;

    courier?: string;
  };

  // ==========================================================
  // VALIDATION
  // ==========================================================

  if (!destination) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Destination wajib diisi",
      },
      { status: 400 }
    );
  }

  if (
    !weight ||
    typeof weight !== "number" ||
    weight <= 0
  ) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Weight harus lebih dari 0",
      },
      { status: 400 }
    );
  }

  if (weight > 30000) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Berat maksimum 30kg",
      },
      { status: 400 }
    );
  }

  if (
    !courier ||
    !VALID_COURIERS.includes(
      courier as Courier
    )
  ) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Kurir tidak valid",
      },
      { status: 400 }
    );
  }

  // ==========================================================
  // CALCULATE COST
  // ==========================================================

  try {
    console.log(
      "CALCULATE:",
      {
        origin:
          ORIGIN_CITY_ID,
        destination,
        weight,
        courier,
      }
    );

    const results =
      await calculateCost({
        origin:
          ORIGIN_CITY_ID,

        destination,

        weight,

        courier:
          courier as Courier,
      });

    return NextResponse.json(
      {
        success: true,
        data: results,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "[API /cost] Error:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Internal server error";

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}