"use client";
// ============================================================
// components/checkout/AddressSelect.tsx
// Dropdown pilih Provinsi dan Kota/Kabupaten
// ============================================================

import { useEffect, useState, useCallback } from "react";

import type {
  Province,
  City,
  ShippingFormData,
  LoadingState,
  ErrorState,
} from "@/app/lib/types";

type Props = {
  formData: ShippingFormData;

  onChange: (
    data: Partial<ShippingFormData>
  ) => void;

  loading: LoadingState;

  errors: ErrorState;

  onLoadingChange: (
    key: keyof LoadingState,
    val: boolean
  ) => void;

  onErrorChange: (
    key: keyof ErrorState,
    val: string | null
  ) => void;
};

// ============================================================
// Skeleton Loader
// ============================================================

function SelectSkeleton({
  label,
}: {
  label: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="h-4 w-24 rounded bg-stone-200 animate-pulse" />

      <div className="h-11 w-full rounded-xl bg-stone-200 animate-pulse" />

      <span className="text-xs text-stone-400">
        {label}
      </span>
    </div>
  );
}

// ============================================================
// COMPONENT
// ============================================================

export default function AddressSelect({
  formData,
  onChange,
  loading,
  errors,
  onLoadingChange,
  onErrorChange,
}: Props) {
  const [provinces, setProvinces] =
    useState<Province[]>([]);

  const [cities, setCities] =
    useState<City[]>([]);

  // ==========================================================
  // FETCH PROVINCES
  // ==========================================================

  const fetchProvinces = useCallback(async () => {
    onLoadingChange("provinces", true);

    onErrorChange("provinces", null);

    try {
      const response = await fetch(
        "/api/rajaongkir/province"
      );

      const json = await response.json();

      if (!response.ok) {
        throw new Error(
          json.error ||
            "Gagal memuat data provinsi"
        );
      }

      setProvinces(json.data || []);
    } catch (error) {
      onErrorChange(
        "provinces",
        error instanceof Error
          ? error.message
          : "Gagal memuat provinsi"
      );
    } finally {
      onLoadingChange("provinces", false);
    }
  }, [onLoadingChange, onErrorChange]);

  useEffect(() => {
    fetchProvinces();
  }, [fetchProvinces]);

  // ==========================================================
  // FETCH CITIES
  // ==========================================================

  const fetchCities = useCallback(
    async (provinceId: string) => {
      if (!provinceId) return;

      onLoadingChange("cities", true);

      onErrorChange("cities", null);

      setCities([]);

      onChange({
        cityId: "",
        cityName: "",
      });

      try {
        const response = await fetch(
          `/api/rajaongkir/city?province=${provinceId}`
        );

        const json = await response.json();

        if (!response.ok) {
          throw new Error(
            json.error ||
              "Gagal memuat data kota"
          );
        }

        setCities(json.data || []);
      } catch (error) {
        onErrorChange(
          "cities",
          error instanceof Error
            ? error.message
            : "Gagal memuat kota"
        );
      } finally {
        onLoadingChange("cities", false);
      }
    },
    [
      onChange,
      onLoadingChange,
      onErrorChange,
    ]
  );

  useEffect(() => {
    if (formData.provinceId) {
      fetchCities(formData.provinceId);
    }
  }, [
    formData.provinceId,
    fetchCities,
  ]);

  // ==========================================================
  // HANDLE PROVINCE CHANGE
  // ==========================================================

  const handleProvinceChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selected = provinces.find(
      (province) =>
        String(province.id) ===
        e.target.value
    );

    onChange({
      provinceId: e.target.value,

      provinceName:
        selected?.name ?? "",

      cityId: "",

      cityName: "",
    });
  };

  // ==========================================================
  // HANDLE CITY CHANGE
  // ==========================================================

  const handleCityChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selected = cities.find(
      (city) =>
        String(city.id) ===
        e.target.value
    );

    onChange({
      cityId: e.target.value,

      cityName:
        selected?.name ?? "",
    });
  };

  return (
    <div className="flex flex-col gap-5">

      {/* ==================================================== */}
      {/* PROVINCE */}
      {/* ==================================================== */}

      {loading.provinces ? (
        <SelectSkeleton label="Memuat data provinsi..." />
      ) : (
        <div className="flex flex-col gap-1.5">

          <label className="text-sm font-semibold text-stone-700">
            Provinsi Tujuan{" "}
            <span className="text-red-500">
              *
            </span>
          </label>

          <select
            value={formData.provinceId}
            onChange={
              handleProvinceChange
            }
            disabled={
              loading.provinces
            }
            className="
              w-full h-11 px-3 rounded-xl
              border border-stone-200
              bg-white text-stone-800 text-sm
              focus:outline-none
              focus:ring-2
              focus:ring-amber-400
              focus:border-transparent
              disabled:bg-stone-100
              disabled:text-stone-400
              disabled:cursor-not-allowed
              transition-all duration-150
            "
          >
            <option value="">
              -- Pilih Provinsi --
            </option>

            {provinces.map(
              (province) => (
                <option
                  key={province.id}
                  value={province.id}
                >
                  {province.name}
                </option>
              )
            )}
          </select>

          {errors.provinces && (
            <div className="flex items-center gap-2 mt-1">

              <span className="text-xs text-red-500">
                {
                  errors.provinces
                }
              </span>

              <button
                type="button"
                onClick={
                  fetchProvinces
                }
                className="
                  text-xs text-amber-600
                  underline
                  hover:text-amber-700
                "
              >
                Coba lagi
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================================================== */}
      {/* CITY */}
      {/* ==================================================== */}

      {loading.cities ? (
        <SelectSkeleton label="Memuat data kota..." />
      ) : (
        <div className="flex flex-col gap-1.5">

          <label className="text-sm font-semibold text-stone-700">
            Kota / Kabupaten{" "}
            <span className="text-red-500">
              *
            </span>
          </label>

          <select
            value={formData.cityId}
            onChange={
              handleCityChange
            }
            disabled={
              !formData.provinceId ||
              loading.cities ||
              cities.length === 0
            }
            className="
              w-full h-11 px-3 rounded-xl
              border border-stone-200
              bg-white text-stone-800 text-sm
              focus:outline-none
              focus:ring-2
              focus:ring-amber-400
              focus:border-transparent
              disabled:bg-stone-100
              disabled:text-stone-400
              disabled:cursor-not-allowed
              transition-all duration-150
            "
          >
            <option value="">
              {!formData.provinceId
                ? "-- Pilih provinsi terlebih dahulu --"
                : cities.length === 0
                ? "-- Tidak ada kota tersedia --"
                : "-- Pilih Kota/Kabupaten --"}
            </option>

            {cities.map((city) => (
              <option
                key={city.id}
                value={city.id}
              >
                {city.name}
              </option>
            ))}
          </select>

          {errors.cities && (
            <div className="flex items-center gap-2 mt-1">

              <span className="text-xs text-red-500">
                {errors.cities}
              </span>

              {formData.provinceId && (
                <button
                  type="button"
                  onClick={() =>
                    fetchCities(
                      formData.provinceId
                    )
                  }
                  className="
                    text-xs text-amber-600
                    underline
                    hover:text-amber-700
                  "
                >
                  Coba lagi
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}