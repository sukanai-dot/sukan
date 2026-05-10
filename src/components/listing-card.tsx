import Image from "next/image";
import { useLocale, useTranslations, useFormatter } from "next-intl";
import { Link } from "@/i18n/navigation";
import FavoriteButton from "@/components/favorite-button";
import {
  getListingImage,
  getLocaleCity,
  getLocaleTitle,
  type Listing,
} from "@/lib/sample-listings";
import type { Locale } from "@/i18n/routing";


export default function ListingCard({ listing }: { listing: Listing }) {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const format = useFormatter();
  const title = getLocaleTitle(listing, locale);
  const city = getLocaleCity(listing, locale);

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group relative block overflow-hidden rounded-[var(--radius-card)] border border-sand-dk/80 bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-elevated"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
        <Image
          src={getListingImage(listing)}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {/* Gradient at bottom for badge legibility */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-earth/55 via-earth/15 to-transparent"
        />
        {listing.tier === "featured" && (
          <span className="absolute top-3 ltr:left-3 rtl:right-3 rounded-pill bg-gradient-to-br from-gold-bright to-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-earth shadow-gold-glow">
            ★ {t("listing.featured")}
          </span>
        )}
        <span className="absolute bottom-3 ltr:left-3 rtl:right-3 rounded-pill bg-card/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-soft backdrop-blur-sm shadow-soft">
          {t(`propertyType.${listing.propertyType}`)}
        </span>
        <div className="absolute top-3 ltr:right-3 rtl:left-3 z-10 pointer-events-auto">
          <FavoriteButton listingId={listing.id} size="sm" />
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl text-ink line-clamp-1 transition-colors duration-200 group-hover:text-terracotta">
            {title}
          </h3>
          <span className="rounded-pill border border-sand-dk/70 bg-sand/60 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-ink-mid whitespace-nowrap">
            {t(`states.${listing.state}`)}
          </span>
        </div>

        <p className="mt-1 text-sm text-ink-mid line-clamp-1 flex items-center gap-1.5">
          <span className="inline-block h-1 w-1 rounded-full bg-gold/60" />
          {city}
        </p>

        <div className="mt-4 flex items-baseline gap-2 tabular">
          <span className="font-display text-2xl font-semibold text-terracotta">
            {format.number(listing.priceUsd, {
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            })}
          </span>
          {listing.period !== "total" && (
            <span className="text-xs text-ink-mid">
              {listing.period === "month"
                ? t("listing.perMonth")
                : t("listing.perYear")}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs text-ink-mid pt-3 border-t border-sand-dk/50">
          {listing.bedrooms !== undefined && (
            <span className="font-medium">{t("listing.bedroomsShort", { count: listing.bedrooms })}</span>
          )}
          {listing.bathrooms !== undefined && (
            <>
              <span aria-hidden className="text-gold/40">·</span>
              <span className="font-medium">
                {t("listing.bathroomsShort", { count: listing.bathrooms })}
              </span>
            </>
          )}
          {listing.areaSqm !== undefined && (
            <>
              <span aria-hidden className="text-gold/40">·</span>
              <span className="font-medium">
                {t("listing.areaShort", {
                  value: format.number(listing.areaSqm, {
                    maximumFractionDigits: 0,
                  }),
                })}
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
