import Link from "next/link";
import { redirect } from "next/navigation";
import { LocaleSwitch, Wordmark } from "@/components/brand";
import { Money } from "@/components/money";
import { getCurrentUser } from "@/lib/current-user";
import { t, type Locale } from "@/lib/i18n";
import { readLocale } from "@/lib/locale";
import { primaryButtonClass, quietButtonClass } from "@/lib/styles";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect(user.onboardingCompletedAt ? "/dashboard" : "/onboarding");
  const locale = await readLocale();

  return (
    <main id="content" className="mx-auto flex min-h-full w-full max-w-6xl flex-col px-5 py-5 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <Wordmark />
        <div className="flex items-center gap-3">
          <LocaleSwitch locale={locale} />
          <Link href="/login" className="hidden text-sm font-medium sm:inline">
            {t(locale, "landingLogin")}
          </Link>
        </div>
      </header>

      <section className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-pine uppercase">{t(locale, "landingKicker")}</p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[1.04] tracking-tight sm:text-6xl">
            {t(locale, "landingTitle")}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-muted">{t(locale, "landingBody")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/register" className={primaryButtonClass}>
              {t(locale, "landingStart")}
            </Link>
            <Link href="/login" className={quietButtonClass}>
              {t(locale, "landingLogin")}
            </Link>
          </div>
          <p className="mt-5 flex max-w-md items-start gap-2 text-sm leading-6 text-muted">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-pine" fill="none">
              <path d="M6 8V6a4 4 0 0 1 8 0v2m-9 0h10v8H5V8Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
            {t(locale, "localPrivacy")}
          </p>
        </div>
        <ExampleCard locale={locale} />
      </section>

      <div className="mb-10 grid gap-5 border-y border-line py-6 sm:grid-cols-3 sm:gap-6">
        <p className="max-w-xs text-sm leading-6 text-ink">{t(locale, "landingFeatureBills")}</p>
        <p className="max-w-xs text-sm leading-6 text-ink">{t(locale, "landingFeatureDaily")}</p>
        <p className="max-w-xs text-sm leading-6 text-ink">{t(locale, "landingFeaturePrivacy")}</p>
      </div>

      <footer className="mt-auto pb-6 text-sm text-muted">{t(locale, "landingFoot")}</footer>
    </main>
  );
}

function ExampleCard({ locale }: { locale: Locale }) {
  return (
    <aside className="rounded-[24px] border border-line bg-surface p-5 shadow-[var(--shadow)] sm:p-7" aria-label={t(locale, "landingExample")}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t(locale, "landingExample")}</p>
          <p className="mt-1 text-sm text-muted">{t(locale, "landingExampleNote")}</p>
        </div>
        <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">EUR</span>
      </div>

      <div className="mt-6 rounded-[20px] bg-pine-deep p-5 text-white sm:p-6">
        <p className="text-sm text-white/75">{t(locale, "landingAvailableAfter")}</p>
        <Money amountMinor={74200} currency="EUR" locale={locale} className="mt-2 block font-sans text-5xl font-semibold tracking-tight sm:text-6xl" />
      </div>

      <dl className="mt-5 divide-y divide-line">
        <ExampleRow label={t(locale, "landingMonthlyIncome")} amountMinor={180000} locale={locale} />
        <ExampleRow label={t(locale, "landingPlanned")} amountMinor={62000} locale={locale} />
        <ExampleRow label={t(locale, "landingSpent")} amountMinor={43800} locale={locale} />
      </dl>
      <p className="mt-4 text-xs leading-5 text-muted">{t(locale, "landingCalculation")}</p>
    </aside>
  );
}

function ExampleRow({ label, amountMinor, locale }: { label: string; amountMinor: number; locale: Locale }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium tabular-nums">
        <Money amountMinor={amountMinor} currency="EUR" locale={locale} />
      </dd>
    </div>
  );
}
