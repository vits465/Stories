"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  MessageCircle,
  ReceiptText,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { useHasMounted } from "@/lib/use-has-mounted";
import { buildOrderWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import { getItemUnitPrice, usePreOrderStore } from "@/store/preorder-store";
import { CustomizeItemModal } from "./CustomizeItemModal";

export function QuickOverlays() {
  const mounted = useHasMounted();
  const isSearchOpen = usePreOrderStore((s) => s.isSearchOpen);
  const setSearchOpen = usePreOrderStore((s) => s.setSearchOpen);
  const isOrdersOpen = usePreOrderStore((s) => s.isOrdersOpen);
  const setOrdersOpen = usePreOrderStore((s) => s.setOrdersOpen);
  const orders = usePreOrderStore((s) => s.orders);
  const items = usePreOrderStore((s) => s.items);
  const isBagOpen = usePreOrderStore((s) => s.isBagOpen);
  const setBagOpen = usePreOrderStore((s) => s.setBagOpen);
  const lastAddedToast = usePreOrderStore((s) => s.lastAddedToast);
  const clearToast = usePreOrderStore((s) => s.clearToast);

  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (!lastAddedToast) return;
    const timer = setTimeout(() => {
      clearToast();
    }, 3200);
    return () => clearTimeout(timer);
  }, [lastAddedToast, clearToast]);

  if (!mounted) return null;

  const filtered = query.trim()
    ? MENU_ITEMS.filter(
        (m) =>
          m.name.toLowerCase().includes(query.toLowerCase()) ||
          m.section.toLowerCase().includes(query.toLowerCase()) ||
          m.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : MENU_ITEMS.filter((m) => m.isBestSeller).slice(0, 6);

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + getItemUnitPrice(i) * i.qty, 0);

  return (
    <>
      {/* Live Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 bg-stories-ink/60"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              className="relative z-10 w-full max-w-lg max-h-[82dvh] flex flex-col bg-stories-cream rounded-3xl border border-stories-clay shadow-2xl overflow-hidden"
            >
              <div className="shrink-0 flex items-center gap-3 px-4 py-3.5 bg-white border-b border-stories-clay">
                <Search className="w-4 h-4 text-stories-muted shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Rosatella pasta, Biscoff, Pizza, Jain..."
                  className="flex-1 bg-transparent text-sm text-stories-ink placeholder:text-stories-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 rounded-full hover:bg-stories-sand text-stories-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-3 flex flex-col gap-1.5">
                <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-stories-muted">
                  {query.trim() ? "Matching Dishes & Drinks" : "Popular at Stories"}
                </span>
                {filtered.length === 0 ? (
                  <p className="text-xs text-stories-muted text-center py-8">
                    No dishes match “{query}”. Try searching for pasta, coffee, fries, or cheesecake.
                  </p>
                ) : (
                  filtered.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSelectedItem(item);
                      }}
                      className="flex items-center gap-3 p-2 rounded-2xl hover:bg-white transition-colors text-left"
                    >
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-stories-sand">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-stories-ink truncate">
                            {item.name}
                          </span>
                          {item.isJainAvailable && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-stories-jain text-[9px] font-bold">
                              J
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-stories-muted block">
                          {item.section} • {item.timing}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-stories-red shrink-0">
                        {formatINR(item.price)}
                      </span>
                    </button>
                  ))
                )}
              </div>

              <div className="px-4 py-3 bg-white border-t border-stories-clay/80 flex items-center justify-between text-xs">
                <span className="text-stories-muted">Want to browse categories?</span>
                <Link
                  href="/menu"
                  onClick={() => setSearchOpen(false)}
                  className="font-bold text-stories-red hover:underline"
                >
                  Open Full Menu →
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Saved Pre-Order Tickets Modal */}
      <AnimatePresence>
        {isOrdersOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOrdersOpen(false)}
              className="fixed inset-0 bg-stories-ink/60"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-md max-h-[85dvh] flex flex-col bg-stories-cream rounded-3xl border border-stories-clay shadow-2xl overflow-hidden"
            >
              <div className="shrink-0 px-5 py-4 bg-white border-b border-stories-clay flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ReceiptText className="w-4 h-4 text-stories-red" />
                  <h3 className="font-display text-lg font-extrabold uppercase text-stories-ink">
                    Your Pre-Order Tickets
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOrdersOpen(false)}
                  aria-label="Close tickets"
                  className="w-8 h-8 rounded-full border border-stories-clay flex items-center justify-center text-stories-ink hover:bg-stories-sand"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-5 flex flex-col gap-3">
                {orders.length === 0 ? (
                  <div className="text-center py-10 flex flex-col items-center gap-3">
                    <p className="text-xs text-stories-muted">
                      No saved pre-order tickets yet on this device.
                    </p>
                    <Link
                      href="/menu"
                      onClick={() => setOrdersOpen(false)}
                      className="px-5 py-2 rounded-full bg-stories-red text-white text-xs font-bold uppercase tracking-wider"
                    >
                      Start a Pre-Order
                    </Link>
                  </div>
                ) : (
                  orders.map((ticket) => (
                    <div
                      key={ticket.orderId}
                      className="bg-white rounded-2xl border border-stories-clay p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-extrabold text-stories-ink">
                          #{ticket.orderId}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-stories-jain text-[10px] font-bold uppercase">
                          Pay at Counter
                        </span>
                      </div>
                      <p className="text-xs text-stories-muted">
                        {ticket.orderMode === "dine-in"
                          ? ticket.tableNumber
                            ? `Table #${ticket.tableNumber}`
                            : "Dine-In"
                          : "Pickup"}{" "}
                        • {ticket.timeSlot} •{" "}
                        {ticket.items.reduce((s, i) => s + i.qty, 0)} items
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-stories-clay/60">
                        <span className="font-mono text-sm font-bold text-stories-red">
                          {formatINR(ticket.total)}
                        </span>
                        <a
                          href={buildOrderWhatsAppUrl(ticket)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp Counter
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add-to-Bag Floating Toast */}
      <AnimatePresence>
        {lastAddedToast && !isBagOpen && (
          <motion.div
            key={lastAddedToast.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 max-w-xs w-full sm:w-auto bg-stories-ink text-white rounded-2xl px-4 py-3 shadow-2xl border border-white/15 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{lastAddedToast.name}</p>
                <p className="text-[10px] text-stories-cream/70">
                  Added {lastAddedToast.qty}× to Pre-Order Bag
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                clearToast();
                setBagOpen(true);
              }}
              className="shrink-0 px-3 py-1 rounded-full bg-stories-amber text-stories-ink text-[11px] font-extrabold uppercase tracking-wider hover:bg-white transition-colors"
            >
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Pre-Order Bar */}
      <AnimatePresence>
        {count > 0 && !isBagOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="md:hidden fixed bottom-4 inset-x-4 z-40"
          >
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="w-full py-3.5 px-5 rounded-full bg-stories-ink text-white shadow-xl flex items-center justify-between border border-white/15"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <ShoppingBag className="w-4 h-4 text-stories-amber" />
                {count} {count === 1 ? "Item" : "Items"} • Pay at Counter
              </span>
              <span className="font-mono text-sm font-extrabold text-stories-amber">
                {formatINR(total)} →
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Customize Modal when picked from Search */}
      <CustomizeItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
