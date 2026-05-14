"use client";

import Link from "next/link";
import { BarChart3, Menu, X } from "lucide-react";
import { useState } from "react";
import { CTAButton } from "./CTAButton";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/kfz-gutachter", label: "KFZ-Gutachter" },
  { href: "/immobiliengutachter", label: "Immobiliengutachter" },
  { href: "/baugutachter", label: "Baugutachter" },
  { href: "/pakete", label: "Pakete" },
  { href: "/portal", label: "Portal" },
  { href: "/sichtbarkeitscheck", label: "Sichtbarkeitscheck" },
  { href: "/dashboard", label: "Demo Dashboard" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/94 shadow-[0_1px_0_rgba(20,33,61,0.03)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-fit items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-ink text-white shadow-card">
            <BarChart3 className="h-6 w-6 text-signal" />
          </span>
          <span className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-ink md:text-2xl">Gutachter Wachstum</span>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-trust md:text-xs">Sichtbarkeit. Vertrauen. Mehr Anfragen.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm font-bold text-graphite transition hover:bg-mist hover:text-trust">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block xl:ml-5">
          <CTAButton href="/sichtbarkeitscheck" className="px-5 py-3">
            Check anfordern
          </CTAButton>
        </div>

        <button
          aria-label="Navigation oeffnen"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white text-ink xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white px-4 pb-5 pt-2 xl:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-semibold text-graphite hover:bg-mist hover:text-trust"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
