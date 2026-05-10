import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Heart } from "lucide-react";
import SukanMark from "@/components/sukan-mark";
import LocaleToggle from "@/components/locale-toggle";
import SavedNavBadge from "@/components/saved-nav-badge";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/[locale]/(auth)/actions";

export default async function Navbar() {
  const t = await getTranslations("nav");
  const brand = await getTranslations("brand");

  let userInitials: string | null = null;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const meta = user.user_metadata as { full_name?: string } | undefined;
      const name = meta?.full_name?.trim() || user.email || "";
      userInitials = name
        .split(/[\s@.]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((s) => s[0]?.toUpperCase() ?? "")
        .join("") || "U";
    }
  } catch {
    userInitials = null;
  }

  const navLinkBase =
    "relative text-sm text-ink-soft hover:text-ink transition-colors duration-200 after:absolute after:left-0 after:rtl:left-auto after:rtl:right-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-terracotta after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="glass-light sticky top-0 z-40">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-ink transition-transform duration-300 hover:-translate-y-px"
          title="Sukan · سُكَن"
        >
          <SukanMark size={40} title={brand("name")} />
          <span className="flex flex-col leading-none">
            <span
              className="font-display text-xl tracking-wide text-ink"
              style={{ fontFamily: "var(--font-arabic)" }}
            >
              سُكَن
            </span>
            <span className="font-display text-[11px] italic text-gold-dk tracking-[0.25em] uppercase">
              Sukan
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <Link href="/listings" className={navLinkBase}>
            {t("browse")}
          </Link>
          <Link href="/saved" className={`${navLinkBase} flex items-center gap-1.5`}>
            <Heart size={14} strokeWidth={1.8} aria-hidden />
            {t("saved")}
            <SavedNavBadge />
          </Link>
          <Link href="/diaspora" className={navLinkBase}>
            {t("diaspora")}
          </Link>
          <Link href="/about" className={navLinkBase}>
            {t("about")}
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          <LocaleToggle />

          {userInitials ? (
            <>
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex items-center gap-2 rounded-pill border border-sand-dk bg-card/60 px-2 py-1 pr-3 text-sm text-ink-soft hover:bg-card hover:border-gold/40 hover:text-ink transition-all duration-200"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-gold-bright to-gold text-earth text-xs font-bold">
                  {userInitials}
                </span>
                <span className="hidden lg:inline font-medium">Dashboard</span>
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="hidden sm:inline-block rounded-pill px-3 py-1.5 text-xs text-ink-mid hover:text-ink hover:bg-sand/60 transition-colors"
                >
                  {t("signOut") ?? "Sign out"}
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/sign-in"
              className="hidden sm:inline-flex rounded-pill border border-sand-dk bg-card/40 px-4 py-1.5 text-sm text-ink-soft hover:text-ink hover:bg-card hover:border-gold/40 transition-all duration-200"
            >
              {t("signIn")}
            </Link>
          )}

          <Link
            href="/post"
            className="inline-flex items-center gap-1.5 rounded-pill bg-gradient-to-br from-[#C84A22] to-terracotta-deep px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(184,66,28,0.25)] hover:-translate-y-px hover:shadow-[0_8px_22px_rgba(184,66,28,0.35)] transition-all duration-200"
          >
            <span className="hidden sm:inline">+</span>
            {t("post")}
          </Link>
        </div>
      </nav>
    </header>
  );
}
