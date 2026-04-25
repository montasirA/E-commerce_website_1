"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User2 } from "lucide-react";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[rgba(244,239,231,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 lg:hidden">
          <button
            aria-label="Open menu"
            className="rounded-full border border-black/10 p-2 transition hover:border-black hover:bg-white"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
        <Link href="/" className="font-display text-2xl tracking-[0.2em] text-ink">
          ATELIER NOIR
        </Link>
        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.22em] text-black/70 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-black">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          {[Search, Heart, User2].map((Icon, index) => (
            <button
              key={index}
              className="rounded-full border border-black/10 p-2 transition hover:border-black hover:bg-white"
              aria-label="Utility action"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-full border border-black bg-black px-4 py-2 text-sm text-white transition hover:bg-stone-900"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

