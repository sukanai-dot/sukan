import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import SukanMark from "@/components/sukan-mark";

export default async function EmptyState() {
  const t = await getTranslations("browse");

  return (
    <div className="flex flex-col items-center justify-center gap-5 py-20 text-center">
      <SukanMark size={80} monochrome="gold" className="opacity-20" />
      <div className="space-y-2">
        <p className="font-display text-3xl text-ink">{t("empty.title")}</p>
        <p className="text-base text-ink-mid">{t("empty.body")}</p>
      </div>
      <Link
        href="/listings"
        className="mt-2 rounded-pill bg-gradient-to-br from-[#C84A22] to-terracotta-deep px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(184,66,28,0.25)] transition-all hover:-translate-y-px hover:shadow-[0_8px_22px_rgba(184,66,28,0.35)]"
      >
        {t("empty.cta")}
      </Link>
    </div>
  );
}
