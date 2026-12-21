"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, QrCode, ReceiptText, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { CAFE_INFO } from "@/data/cafe";
import { useHasMounted } from "@/lib/use-has-mounted";
import { formatINR } from "@/lib/whatsapp";
import { getItemUnitPrice, usePreOrderStore } from "@/store/preorder-store";
import { ScrollProgressBar } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/our-story", label: "Our Story" },
  { href: "/combos", label: "Combos" },
  { href: "/visit", label: "Visit Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const mounted = useHasMounted();
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = usePreOrderStore((s) => s.items);
  const orders = usePreOrderStore((s) => s.orders);
  const tableNumber = usePreOrderStore((s) => s.tableNumber);
  const setBagOpen = usePreOrderStore((s) => s.setBagOpen);
  const setOrdersOpen = usePreOrderStore((s) => s.setOrdersOpen);
  const setSearchOpen = usePreOrderStore((s) => s.setSearchOpen);

  const count = mounted ? items.reduce((sum, i) => sum + i.qty, 0) : 0;
  const total = mounted
    ? items.reduce((sum, i) => sum + getItemUnitPrice(i) * i.qty, 0)
    : 0;
  const ordersCount = mounted ? orders.length : 0;
  const activeTable = mounted ? tableNumber : null;

  if (pathname === "/") {
    return <header className="brew-header">
      <Link href="/" className="brew-brand">Stories Café</Link>
      <div className="brew-actions">
        <Link className="brew-dark" href="/menu">Order now</Link>
        <button className="brew-dark brew-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="brew-nav" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={18}/> : <Menu size={18}/>}</button>
      </div>
      {mobileOpen && <nav id="brew-nav" onKeyDown={e=>{if(e.key==="Escape"){setMobileOpen(false);document.querySelector<HTMLButtonElement>(".brew-toggle")?.focus();}}}>
        {NAV_LINKS.map(l=><Link key={l.href} href={l.href} onClick={()=>setMobileOpen(false)}>{l.label}</Link>)}
        <button onClick={()=>{setMobileOpen(false);setSearchOpen(true)}}>Search menu</button>
        <button onClick={()=>{setMobileOpen(false);setBagOpen(true)}}>Order bag ({count})</button>
        <button onClick={()=>{setMobileOpen(false);setOrdersOpen(true)}}>My orders</button>
      </nav>}
    </header>;
  }
  return (
    <>
      <ScrollProgressBar />

      {/* Sticky Header (Opaque Cream for Zero Scroll Blur Lag) */}
      <header className="sticky top-0 z-40 bg-stories-cream/[0.98] border-b border-stories-clay/80 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 -ml-2 rounded-full text-stories-ink hover:bg-stories-sand transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" prefetch={true} className="shrink-0 flex items-center gap-2.5 group">
              <Image
                src="/images/brand/logo-stories.png"
                alt="STORIES — Where Every Story Begins"
                width={136}
                height={43}
                priority
                className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </Link>

            {activeTable && (
              <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stories-glow border border-stories-amber/40 text-[10px] font-mono font-bold uppercase text-stories-ink">
                <QrCode className="w-3 h-3 text-stories-red" />
                Table #{activeTable}
              </span>
            )}
          </div>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150 rounded-full ${
                    active
                      ? "bg-stories-red/10 text-stories-red"
                      : "text-stories-ink hover:text-stories-red hover:bg-stories-sand/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search menu"
              className="p-2 rounded-full text-stories-ink hover:bg-stories-sand hover:text-stories-red transition-colors"
              title="Search menu"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setOrdersOpen(true)}
              aria-label="My pre-order tickets"
              className="relative p-2 rounded-full text-stories-ink hover:bg-stories-sand hover:text-stories-red transition-colors"
              title="My Pre-Order Tickets"
            >
              <ReceiptText className="w-[18px] h-[18px]" />
              {ordersCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-stories-amber" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Open pre-order bag"
              className="inline-flex items-center gap-2 pl-3.5 pr-4 py-2 rounded-full bg-stories-red text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-stories-red-dark active:scale-95 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Pre-Order</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-stories-red text-[11px] font-extrabold tabular-nums">
                {count}
              </span>
              {total > 0 && (
                <span className="hidden lg:inline font-mono text-[11px] text-white/90 tabular-nums border-l border-white/25 pl-2">
                  {formatINR(total)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-stories-clay/60 bg-stories-cream">
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wide transition-colors ${
                      active
                        ? "bg-stories-red text-white"
                        : "text-stories-ink hover:bg-stories-sand"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-2 pt-3 border-t border-stories-clay/60 px-2 flex items-center justify-between text-xs text-stories-muted">
                <span>{CAFE_INFO.shortAddress}</span>
                <a
                  href={`tel:${CAFE_INFO.phoneRaw}`}
                  className="font-bold text-stories-red"
                >
                  Call Cafe
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
