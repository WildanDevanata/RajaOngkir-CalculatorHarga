"use client";

import type { CourierResult, SelectedShipping } from "@/app/lib/types";
import { formatRupiah } from "@/app/lib/currency";

type Props = {
  results: CourierResult[];
  selected: SelectedShipping | null;
  onSelect: (shipping: SelectedShipping) => void;
  loading: boolean;
};

function ServiceSkeleton() {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-stone-100">
      <div className="flex flex-col gap-2">
        <div className="h-4 w-16 rounded bg-stone-200 animate-pulse" />
        <div className="h-3 w-32 rounded bg-stone-100 animate-pulse" />
        <div className="h-3 w-24 rounded bg-stone-100 animate-pulse" />
      </div>

      <div className="h-5 w-20 rounded bg-stone-200 animate-pulse" />
    </div>
  );
}

export default function OngkirResult({
  results,
  selected,
  onSelect,
  loading,
}: Props) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3 mt-2">
        <div className="h-4 w-32 rounded bg-stone-200 animate-pulse" />

        {[...Array(3)].map((_, i) => (
          <ServiceSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!results || results.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4 mt-2">
      <h3 className="text-sm font-semibold text-stone-700">
        Pilih Layanan Pengiriman
      </h3>

      <div className="flex flex-col gap-2">
        {results.map((service, index) => {
          const isSelected =
            selected?.courier === service.code &&
            selected?.service === service.service;

          return (
            <button
              key={`${service.code}-${service.service}-${index}`}
              type="button"
              onClick={() =>
                onSelect({
                  courier: service.code,
                  courierName: service.name,
                  service: service.service,
                  description: service.description,
                  cost: service.cost,
                  etd: service.etd,
                })
              }
              className={`
                flex items-center justify-between w-full p-4 rounded-xl border-2
                text-left transition-all duration-150 group
                focus:outline-none focus:ring-2 focus:ring-amber-400
                ${
                  isSelected
                    ? "border-amber-400 bg-amber-50 shadow-sm shadow-amber-100"
                    : "border-stone-100 bg-white hover:border-stone-300 hover:shadow-sm"
                }
              `}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-bold ${
                      isSelected
                        ? "text-amber-700"
                        : "text-stone-800"
                    }`}
                  >
                    {service.service}
                  </span>

                  <span className="text-xs text-stone-400">
                    {service.description}
                  </span>
                </div>

                <span className="text-xs text-stone-400">
                  {service.name}
                </span>

                <span className="text-xs text-stone-400">
                  Estimasi {service.etd}
                </span>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0 ml-3">
                <span
                  className={`text-sm font-bold ${
                    isSelected
                      ? "text-amber-600"
                      : "text-stone-800"
                  }`}
                >
                  {formatRupiah(service.cost)}
                </span>

                {isSelected && (
                  <span className="text-xs text-amber-500 font-medium">
                    ✓ Dipilih
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}