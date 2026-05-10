"use client";

import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { SUDAN_STATES, type SudanState, type PropertyType, type Amenity } from "@/lib/sample-listings";
import SavedSearches from "./saved-searches";

const PROPERTY_TYPES: PropertyType[] = [
  "apartment", "house", "villa", "studio",
  "shop", "office", "land", "warehouse",
];

const AMENITY_KEYS: Amenity[] = [
  "parking", "generator", "water_tank", "furnished",
  "garden", "security", "ac", "solar", "wifi",
  "elevator", "balcony", "rooftop",
];

const inputCls =
  "w-full bg-card border border-sand-dk rounded-md px-3 py-2.5 text-ink text-sm placeholder:text-ink-mid/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition-colors";

const selectCls =
  "w-full bg-card border border-sand-dk rounded-md px-3 py-2.5 text-ink text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 appearance-none cursor-pointer transition-colors";

// Group header: tiny, uppercase, generous tracking — readable bronze on light
const groupHeader = "text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dk";

// Hairline divider on light surface
const groupDivider = "border-t border-sand-dk/70 pt-5 mt-5";

interface FilterSidebarProps {
  className?: string;
  onClose?: () => void;
}

export default function FilterSidebar({ className = "", onClose }: FilterSidebarProps) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current values
  const currentState = searchParams.get("state") ?? "";
  const currentType = searchParams.get("type") ?? "";
  const currentPurpose = searchParams.get("purpose") ?? "";
  const currentMaxPrice = searchParams.get("maxPrice") ?? "";
  const currentMinBedrooms = searchParams.get("minBedrooms") ?? "";
  const currentAmenities = searchParams.getAll("amenity");

  function buildParams(overrides: Record<string, string | string[] | undefined>) {
    const p = new URLSearchParams();
    const base: Record<string, string | string[]> = {
      state: currentState,
      type: currentType,
      purpose: currentPurpose,
      maxPrice: currentMaxPrice,
      minBedrooms: currentMinBedrooms,
      amenity: currentAmenities,
    };
    // Preserve non-filter params (sort, view) from URL
    const sort = searchParams.get("sort");
    if (sort) base.sort = sort;
    const view = searchParams.get("view");
    if (view) base.view = view;

    const merged = { ...base, ...overrides };
    for (const [k, v] of Object.entries(merged)) {
      if (!v || v === "" || (Array.isArray(v) && v.length === 0)) continue;
      if (Array.isArray(v)) {
        v.forEach((item) => p.append(k, item));
      } else {
        p.set(k, v);
      }
    }
    return p.toString();
  }

  function push(overrides: Record<string, string | string[] | undefined>) {
    const qs = buildParams(overrides);
    router.push((qs ? `${pathname}?${qs}` : pathname) as Parameters<typeof router.push>[0]);
    onClose?.();
  }

  function toggleAmenity(key: Amenity) {
    const next = currentAmenities.includes(key)
      ? currentAmenities.filter((a) => a !== key)
      : [...currentAmenities, key];
    push({ amenity: next, page: undefined });
  }

  return (
    <aside className={`space-y-0 ${className}`}>
      {/* ─── Saved searches ─────────────────────────────────────────────────── */}
      <div className="mb-5">
        <SavedSearches />
      </div>

      {/* ─── State ──────────────────────────────────────────────────────────── */}
      <div>
        <p className={`mb-3 ${groupHeader}`}>{t("browse.stateLabel")}</p>
        <select
          className={selectCls}
          value={currentState}
          onChange={(e) => push({ state: e.target.value || undefined, page: undefined })}
          aria-label={t("browse.stateLabel")}
        >
          <option value="">{t("browse.anyState")}</option>
          {SUDAN_STATES.map((s) => (
            <option key={s} value={s}>
              {t(`states.${s}`)}
            </option>
          ))}
        </select>
      </div>

      {/* ─── Property type ──────────────────────────────────────────────────── */}
      <div className={groupDivider}>
        <p className={`mb-3 ${groupHeader}`}>{t("browse.typeLabel")}</p>
        <select
          className={selectCls}
          value={currentType}
          onChange={(e) => push({ type: e.target.value || undefined, page: undefined })}
          aria-label={t("browse.typeLabel")}
        >
          <option value="">{t("browse.anyType")}</option>
          {PROPERTY_TYPES.map((pt) => (
            <option key={pt} value={pt}>
              {t(`propertyType.${pt}`)}
            </option>
          ))}
        </select>
      </div>

      {/* ─── Purpose ────────────────────────────────────────────────────────── */}
      <div className={groupDivider}>
        <p className={`mb-3 ${groupHeader}`}>{t("browse.purposeLabel")}</p>
        <div className="flex gap-2">
          {(["", "rent", "sale"] as const).map((val) => {
            const label =
              val === "" ? t("browse.anyPurpose") :
              val === "rent" ? t("browse.purposeRent") :
              t("browse.purposeSale");
            const active = currentPurpose === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => push({ purpose: val || undefined, page: undefined })}
                className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold border transition-all duration-200 ${
                  active
                    ? "bg-terracotta border-terracotta text-white shadow-soft"
                    : "bg-card border-sand-dk text-ink-soft hover:border-gold/50 hover:bg-sand/40"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── Min bedrooms ───────────────────────────────────────────────────── */}
      <div className={groupDivider}>
        <p className={`mb-3 ${groupHeader}`}>{t("browse.minBedrooms")}</p>
        <input
          type="number"
          min={0}
          max={20}
          className={inputCls}
          value={currentMinBedrooms}
          placeholder="0"
          onChange={(e) =>
            push({ minBedrooms: e.target.value || undefined, page: undefined })
          }
          aria-label={t("browse.minBedrooms")}
        />
      </div>

      {/* ─── Max price ──────────────────────────────────────────────────────── */}
      <div className={groupDivider}>
        <p className={`mb-3 ${groupHeader}`}>{t("browse.maxPrice")}</p>
        <input
          type="number"
          min={0}
          step={100}
          className={inputCls}
          value={currentMaxPrice}
          placeholder={t("browse.anyAmount")}
          onChange={(e) =>
            push({ maxPrice: e.target.value || undefined, page: undefined })
          }
          aria-label={t("browse.maxPrice")}
        />
      </div>

      {/* ─── Amenities ──────────────────────────────────────────────────────── */}
      <div className={groupDivider}>
        <p className={`mb-3 ${groupHeader}`}>{t("browse.amenitiesLabel")}</p>
        <div className="space-y-2.5">
          {AMENITY_KEYS.map((key) => {
            const checked = currentAmenities.includes(key);
            return (
              <label
                key={key}
                className="flex cursor-pointer items-center gap-3 text-sm text-ink-soft hover:text-ink transition-colors group/amen"
              >
                {/* Custom checkbox with micro-animation */}
                <span
                  onClick={() => toggleAmenity(key)}
                  role="checkbox"
                  aria-checked={checked}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === " " || e.key === "Enter") toggleAmenity(key);
                  }}
                  className={`relative flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-sm border transition-all duration-200 ${
                    checked
                      ? "border-terracotta bg-terracotta"
                      : "border-sand-dk bg-card group-hover/amen:border-gold/60"
                  }`}
                >
                  {checked && (
                    <svg
                      viewBox="0 0 12 12"
                      className="relative h-3 w-3 text-white animate-fade-up"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <polyline points="1.5,6 4.5,9 10.5,3" />
                    </svg>
                  )}
                </span>
                <span
                  onClick={() => toggleAmenity(key)}
                  className="select-none font-medium"
                >
                  {t(`amenity.${key}`)}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* ─── Clear all ──────────────────────────────────────────────────────── */}
      <div className="mt-6 pt-6 border-t border-sand-dk/70">
        <button
          type="button"
          onClick={() => router.push("/listings" as Parameters<typeof router.push>[0])}
          className="w-full rounded-md border border-sand-dk bg-card px-4 py-2.5 text-sm font-medium text-ink-soft transition-all duration-200 hover:border-terracotta/40 hover:text-terracotta hover:bg-terracotta-soft/40"
        >
          {t("browse.clearFilters")}
        </button>
      </div>
    </aside>
  );
}
