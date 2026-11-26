import { redirect } from "next/navigation";
import { BottomNav, SideNav } from "@/components/nav";
import { Wordmark } from "@/components/brand";
import { LogoutButton } from "@/components/logout-button";
import { getCurrentUser } from "@/lib/current-user";
import { isLocale, t, type Locale } from "@/lib/i18n";

export default async function ShellLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();
  if (!user || !isLocale(user.locale)) redirect("/api/session/end");
  if (!user.onboardingCompletedAt) redirect("/onboarding");
  const locale: Locale = user.locale;

  const items = [
    { href: "/dashboard", label: t(locale, "navHome") },
    { href: "/add", label: t(locale, "navAdd") },
    { href: "/transactions", label: t(locale, "navHistory") },
    { href: "/plan", label: t(locale, "navPlan") },
    { href: "/savings", label: t(locale, "navSavings") },
  ];
  const moreItems = [
    { href: "/income", label: t(locale, "navIncome") },
    { href: "/budgets", label: t(locale, "navBudgets") },
    { href: "/reports", label: t(locale, "navReports") },
    { href: "/settings", label: t(locale, "navSettings") },
  ];
  const mobile = [
    { href: "/dashboard", label: t(locale, "navHome") },
    { href: "/transactions", label: t(locale, "navHistory") },
    { href: "/add", label: t(locale, "navAdd") },
    { href: "/plan", label: t(locale, "navPlan") },
  ];

  return (
    <div className="mx-auto grid min-h-full w-full max-w-7xl md:grid-cols-[232px_minmax(0,1fr)]">
      <aside className="hidden border-r border-line px-4 py-6 md:flex md:flex-col md:px-5">
        <Wordmark />
        <div className="mt-8">
          <SideNav items={items} moreItems={moreItems} moreLabel={t(locale, "navMore")} />
        </div>
        <div className="mt-auto pt-6">
          <LogoutButton locale={locale} wide />
        </div>
      </aside>
      <div className="min-w-0 px-5 py-6 pb-28 md:px-9 md:py-8 md:pb-10">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div className="md:hidden">
            <Wordmark />
          </div>
          <div className="ml-auto">
            <LogoutButton locale={locale} />
          </div>
        </div>
        <div id="content">{children}</div>
      </div>
      <BottomNav items={mobile} moreItems={moreItems} moreLabel={t(locale, "navMore")} />
    </div>
  );
}
