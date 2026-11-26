"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export type NavItem = {
  href: string;
  label: string;
};

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
}

function NavIcon({ href, className = "h-5 w-5" }: { href: string; className?: string }) {
  const icons: Record<string, ReactNode> = {
    "/dashboard": (
      <>
        <path d="m3.5 10 8.5-7 8.5 7" />
        <path d="M5.5 9v11h13V9M9 20v-6h6v6" />
      </>
    ),
    "/add": <path d="M12 5v14M5 12h14" />,
    "/transactions": (
      <>
        <path d="M8 6h12M8 12h12M8 18h12" />
        <circle cx="4" cy="6" r=".75" />
        <circle cx="4" cy="12" r=".75" />
        <circle cx="4" cy="18" r=".75" />
      </>
    ),
    "/plan": (
      <>
        <rect x="3.5" y="5" width="17" height="16" rx="2" />
        <path d="M7.5 3v4M16.5 3v4M3.5 10h17" />
      </>
    ),
    "/savings": (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M21 12h-2" />
      </>
    ),
    "/income": (
      <>
        <path d="m4 16 5-5 3 3 8-8" />
        <path d="M14 6h6v6" />
      </>
    ),
    "/budgets": (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="9" cy="6" r="1.5" fill="currentColor" />
        <circle cx="15" cy="12" r="1.5" fill="currentColor" />
        <circle cx="8" cy="18" r="1.5" fill="currentColor" />
      </>
    ),
    "/reports": (
      <>
        <path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7" />
      </>
    ),
    "/settings": (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="19" cy="12" r="1" fill="currentColor" />
      </>
    ),
  };
  const icon = icons[href] ?? (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="19" cy="12" r="1" fill="currentColor" />
    </>
  );

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {icon}
    </svg>
  );
}

function SideNavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const active = isActive(pathname, item.href);
  const add = item.href === "/add";

  return (
    <li>
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition ${
          add
            ? "bg-pine text-white hover:bg-pine-deep"
            : active
              ? "bg-pine-soft text-pine-deep"
              : "text-ink hover:bg-white hover:text-pine-deep"
        }`}
      >
        <NavIcon href={item.href} className="h-[18px] w-[18px] shrink-0" />
        {item.label}
      </Link>
    </li>
  );
}

export function SideNav({
  items,
  moreItems,
  moreLabel,
}: {
  items: NavItem[];
  moreItems: NavItem[];
  moreLabel: string;
}) {
  return (
    <nav aria-label="Menaxho">
      <ul className="flex flex-col gap-1">
        {items.map((item) => <SideNavLink key={item.href} item={item} />)}
      </ul>
      <div className="my-5 border-t border-line" />
      <p className="mb-2 px-3 text-xs font-semibold tracking-[0.12em] text-muted uppercase">{moreLabel}</p>
      <ul className="flex flex-col gap-1">
        {moreItems.map((item) => <SideNavLink key={item.href} item={item} />)}
      </ul>
    </nav>
  );
}

export function BottomNav({
  items,
  moreItems,
  moreLabel,
}: {
  items: NavItem[];
  moreItems: NavItem[];
  moreLabel: string;
}) {
  const pathname = usePathname();
  const moreActive = moreItems.some((item) => isActive(pathname, item.href));

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 px-2 py-2 backdrop-blur md:hidden" aria-label="Menaxho">
      <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          const add = item.href === "/add";
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium transition hover:bg-paper ${
                  add ? "text-pine" : active ? "text-pine-deep" : "text-muted hover:text-ink"
                }`}
              >
                <span className={add ? "grid h-8 w-8 place-items-center rounded-full bg-pine text-white" : "grid h-5 w-5 place-items-center"}>
                  <NavIcon href={item.href} className={add ? "h-[18px] w-[18px]" : "h-5 w-5"} />
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
        <li>
          <details className="group relative">
            <summary
              className={`flex min-h-14 cursor-pointer list-none flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium transition hover:bg-paper ${
                moreActive ? "text-pine-deep" : "text-muted hover:text-ink"
              }`}
            >
              <NavIcon href="more" />
              <span>{moreLabel}</span>
            </summary>
            <div className="absolute bottom-[calc(100%+0.75rem)] right-0 z-30 w-56 rounded-2xl border border-line bg-surface p-2 shadow-[var(--shadow)]">
              <ul className="flex flex-col gap-1">
                {moreItems.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={(event) => {
                          const details = event.currentTarget.closest("details");
                          if (details) details.open = false;
                        }}
                        className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium ${
                          active ? "bg-pine-soft text-pine-deep" : "text-ink hover:bg-paper"
                        }`}
                      >
                        <NavIcon href={item.href} className="h-[18px] w-[18px]" />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </details>
        </li>
      </ul>
    </nav>
  );
}
