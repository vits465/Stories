"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useHasMounted } from "@/lib/use-has-mounted";
import { buildOrderWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import { getItemUnitPrice, usePreOrderStore } from "@/store/preorder-store";

interface TimeSlotOption {
  label: string;
  availableAfter101: boolean;
  isAsap?: boolean;
}

const TIME_SLOTS: TimeSlotOption[] = [
  { label: "In 15–20 mins", availableAfter101: true, isAsap: true },
  { label: "12:30 PM", availableAfter101: false },
  { label: "1:30 PM", availableAfter101: true },
  { label: "4:30 PM", availableAfter101: true },
  { label: "7:00 PM", availableAfter101: true },
  { label: "8:30 PM", availableAfter101: true },
  { label: "10:00 PM", availableAfter101: true },
];

const SEATING_OPTIONS = [
  "Any Available Table",
  "Moon Wall Lounge",
  "Glass Patio",
  "Storyteller Mural Wall",
];

export function PreOrderDrawer() {
  const mounted = useHasMounted();
  const isBagOpen = usePreOrderStore((s) => s.isBagOpen);
  const setBagOpen = usePreOrderStore((s) => s.setBagOpen);
  const items = usePreOrderStore((s) => s.items);
  const activeTicket = usePreOrderStore((s) => s.activeTicket);
  const setActiveTicket = usePreOrderStore((s) => s.setActiveTicket);
  const tableNumber = usePreOrderStore((s) => s.tableNumber);
  const setTableNumber = usePreOrderStore((s) => s.setTableNumber);
  const updateQty = usePreOrderStore((s) => s.updateQty);
  const removeItem = usePreOrderStore((s) => s.removeItem);
  const submitOrder = usePreOrderStore((s) => s.submitOrder);

  const [orderMode, setOrderMode] = useState<"pickup" | "dine-in">("dine-in");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0].label);
  const [seatingPreference, setSeatingPreference] = useState(SEATING_OPTIONS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isNowAfter101, setIsNowAfter101] = useState(true);

  const hasAfter101Items = items.some((item) => item.timing === "After 1:01 PM");

  // Refresh whether local time is >= 1:01 PM whenever drawer opens
  useEffect(() => {
    if (!mounted || !isBagOpen) return;
    const now = new Date();
    setIsNowAfter101(now.getHours() * 60 + now.getMinutes() >= 13 * 60 + 1);
  }, [mounted, isBagOpen]);

  const isSlotDisabled = (slot: TimeSlotOption) => {
    if (!hasAfter101Items) return false;
    if (!slot.availableAfter101) return true;
    if (slot.isAsap && !isNowAfter101) return true;
    return false;
  };

  // Auto-correct time slot if After 1:01 PM rule locks current selection
  useEffect(() => {
    if (!hasAfter101Items) return;
    const current = TIME_SLOTS.find((s) => s.label === timeSlot);
    const locked =
      current && (!current.availableAfter101 || (current.isAsap && !isNowAfter101));
    if (locked) {
      const firstValid = TIME_SLOTS.find(
        (s) => s.availableAfter101 && !(s.isAsap && !isNowAfter101)
      );
      if (firstValid) setTimeSlot(firstValid.label);
    }
  }, [hasAfter101Items, isNowAfter101, timeSlot]);

  // If Table QR is active, default to dine-in
  useEffect(() => {
    if (tableNumber) {
      setOrderMode("dine-in");
    }
  }, [tableNumber]);

  if (!mounted) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + getItemUnitPrice(item) * item.qty,
    0
  );

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!customerName.trim()) {
      setErrorMsg("Please enter your name for the counter token.");
      return;
    }
    const cleanDigits = customerPhone.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }
    setErrorMsg("");
    submitOrder({
      customerName,
      customerPhone,
      orderMode,
      timeSlot,
      tableNumber: orderMode === "dine-in" && tableNumber ? tableNumber : undefined,
      seatingPreference:
        orderMode === "dine-in"
          ? tableNumber
            ? `Table #${tableNumber}`
            : seatingPreference
          : undefined,
      notes,
    });
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Pre-Order Bag"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setBagOpen(false);
              setActiveTicket(null);
            }}
            className="fixed inset-0 bg-stories-ink/60"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-stories-cream h-dvh sm:h-full shadow-2xl flex flex-col border-l border-stories-clay"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-stories-clay/80 flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-stories-ink">
                  {activeTicket ? "Pre-Order Ticket" : "Your Pre-Order"}
                </h2>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stories-jain">
                  Zero Online Fee • Pay at Counter
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBagOpen(false);
                  setActiveTicket(null);
                }}
                aria-label="Close pre-order drawer"
                className="w-9 h-9 rounded-full border border-stories-clay flex items-center justify-center text-stories-ink hover:bg-stories-sand transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {activeTicket ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl border border-stories-clay p-5 shadow-card flex flex-col gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-stories-jain flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stories-jain">
                        Pre-Order Confirmed
                      </span>
                      <h3 className="font-display text-2xl font-extrabold text-stories-ink">
                        Token #{activeTicket.orderId}
                      </h3>
                      <p className="text-xs text-stories-muted">
                        Show this token at the Stories Cafe counter and pay on arrival.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 bg-stories-cream rounded-xl p-3 text-xs border border-stories-clay/60">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stories-muted block">
                        Guest
                      </span>
                      <span className="font-bold text-stories-ink break-words block">
                        {activeTicket.customerName}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stories-muted block">
                        Arrival
                      </span>
                      <span className="font-bold text-stories-ink">{activeTicket.timeSlot}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stories-muted block">
                        Order Type
                      </span>
                      <span className="font-bold text-stories-ink">
                        {activeTicket.orderMode === "dine-in"
                          ? activeTicket.tableNumber
                            ? `Table #${activeTicket.tableNumber}`
                            : "Dine-In Table"
                          : "Counter Pickup"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stories-muted block">
                        Payment
                      </span>
                      <span className="font-bold text-stories-jain">Pay at Counter</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-stories-clay/60 pt-3">
                    {activeTicket.items.map((item) => (
                      <div key={item.key} className="flex items-start justify-between gap-2 text-xs">
                        <div>
                          <span className="font-bold text-stories-ink">
                            {item.qty}× {item.name}
                          </span>
                          {item.isJain && (
                            <span className="ml-1.5 px-1.5 py-0.5 rounded bg-emerald-100 text-stories-jain text-[10px] font-bold">
                              JAIN
                            </span>
                          )}
                          {item.addons.length > 0 && (
                            <p className="text-[11px] text-stories-muted">
                              + {item.addons.map((a) => a.name).join(", ")}
                            </p>
                          )}
                          {item.note && (
                            <p className="text-[11px] italic text-stories-muted">Note: {item.note}</p>
                          )}
                        </div>
                        <span className="font-mono font-semibold text-stories-ink shrink-0">
                          {formatINR(getItemUnitPrice(item) * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-dashed border-stories-clay pt-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-stories-ink">Payable at Counter</span>
                    <span className="font-mono text-lg font-extrabold text-stories-red">
                      {formatINR(activeTicket.total)}
                    </span>
                  </div>

                  <a
                    href={buildOrderWhatsAppUrl(activeTicket)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Pre-Order to Cafe WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTicket(null);
                      setBagOpen(false);
                    }}
                    className="w-full py-2.5 rounded-full border border-stories-clay text-xs font-bold uppercase tracking-wider text-stories-ink hover:bg-stories-sand transition-colors"
                  >
                    Continue Browsing
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14 gap-4">
                  <div className="w-16 h-16 rounded-full bg-stories-sand flex items-center justify-center text-stories-red">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div className="max-w-xs">
                    <h3 className="font-display text-lg font-extrabold text-stories-ink">
                      Your Pre-Order Bag is Empty
                    </h3>
                    <p className="text-xs text-stories-muted mt-1 leading-relaxed">
                      Add specialty coffees, sourdough toasts, Rosatella pasta, or cheesecakes and pay right at the counter when you arrive.
                    </p>
                  </div>
                  <Link
                    href="/menu"
                    onClick={() => setBagOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-stories-red text-white text-xs font-bold uppercase tracking-wider hover:bg-stories-red-dark transition-colors"
                  >
                    Explore Menu
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {/* Bag Items */}
                  <div className="flex flex-col gap-3">
                    {items.map((item) => {
                      const unit = getItemUnitPrice(item);
                      return (
                        <motion.div
                          layout
                          key={item.key}
                          className="bg-white rounded-2xl border border-stories-clay/80 p-3 flex gap-3 shadow-sm"
                        >
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-stories-sand">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-xs font-extrabold text-stories-ink leading-snug">
                                {item.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                aria-label={`Remove ${item.name}`}
                                className="text-stories-muted hover:text-stories-red p-0.5"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              {item.isJain && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-stories-jain text-[10px] font-bold">
                                  JAIN
                                </span>
                              )}
                              {item.timing === "After 1:01 PM" && (
                                <span className="px-1.5 py-0.5 rounded bg-stories-glow text-stories-espresso text-[10px] font-semibold">
                                  After 1:01 PM
                                </span>
                              )}
                            </div>

                            {item.addons.length > 0 && (
                              <p className="text-[11px] text-stories-muted mt-1 truncate">
                                + {item.addons.map((a) => a.name).join(", ")}
                              </p>
                            )}
                            {item.note && (
                              <p className="text-[11px] italic text-stories-muted mt-0.5 truncate">
                                “{item.note}”
                              </p>
                            )}

                            <div className="flex items-center justify-between mt-2">
                              <span className="font-mono text-xs font-bold text-stories-ink">
                                {formatINR(unit * item.qty)}
                              </span>
                              <div className="inline-flex items-center gap-2 rounded-full border border-stories-clay bg-stories-cream px-2 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="p-0.5 text-stories-ink hover:text-stories-red"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-bold tabular-nums min-w-[16px] text-center">
                                  {item.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.key, 1)}
                                  aria-label="Increase quantity"
                                  className="p-0.5 text-stories-ink hover:text-stories-red"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {hasAfter101Items && (
                    <div className="flex items-start gap-2 rounded-xl bg-stories-glow border border-stories-amber/40 p-3 text-[11px] text-stories-espresso">
                      <Clock className="w-4 h-4 text-stories-amber shrink-0 mt-0.5" />
                      <span>
                        <strong>After 1:01 PM Kitchen Rule:</strong> Pizza, Pasta, Garlic Bread &amp; Rice slots before 1:01 PM are automatically locked.
                      </span>
                    </div>
                  )}

                  {/* Pay at Counter Pre-Order Form */}
                  <form
                    id="preorder-checkout-form"
                    onSubmit={handleConfirm}
                    className="flex flex-col gap-3.5 bg-white rounded-2xl border border-stories-clay/80 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-stories-ink">
                        Pre-Order Details
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-stories-jain">
                        <Sparkles className="w-3 h-3" /> Pay at Counter
                      </span>
                    </div>

                    {/* Active Table QR Indicator */}
                    {tableNumber && (
                      <div className="flex items-center justify-between bg-stories-glow border border-stories-amber/40 rounded-xl px-3 py-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-bold text-stories-ink">
                          <QrCode className="w-4 h-4 text-stories-red" />
                          Dine-In Table #{tableNumber} Active
                        </span>
                        <button
                          type="button"
                          onClick={() => setTableNumber(null)}
                          className="text-[11px] font-bold text-stories-muted hover:text-stories-red underline"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    {/* Mode Toggle */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setOrderMode("dine-in")}
                        className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                          orderMode === "dine-in"
                            ? "bg-stories-ink text-white border-stories-ink"
                            : "bg-stories-cream text-stories-ink border-stories-clay hover:bg-stories-sand"
                        }`}
                      >
                        <Utensils className="w-3.5 h-3.5" />
                        Dine-In Ready
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderMode("pickup")}
                        className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                          orderMode === "pickup"
                            ? "bg-stories-ink text-white border-stories-ink"
                            : "bg-stories-cream text-stories-ink border-stories-clay hover:bg-stories-sand"
                        }`}
                      >
                        <Store className="w-3.5 h-3.5" />
                        Counter Pickup
                      </button>
                    </div>

                    {/* Arrival Time */}
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1.5">
                        Arrival Time
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {TIME_SLOTS.map((slot) => {
                          const disabled = isSlotDisabled(slot);
                          return (
                            <button
                              key={slot.label}
                              type="button"
                              disabled={disabled}
                              title={
                                disabled
                                  ? "Available from 1:01 PM onward for Pizza/Pasta/Rice"
                                  : undefined
                              }
                              onClick={() => setTimeSlot(slot.label)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                                disabled
                                  ? "bg-stories-sand/50 text-stories-muted/40 border-stories-clay/50 line-through cursor-not-allowed"
                                  : timeSlot === slot.label
                                  ? "bg-stories-red text-white border-stories-red"
                                  : "bg-stories-cream text-stories-ink border-stories-clay hover:bg-stories-sand"
                              }`}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {orderMode === "dine-in" && !tableNumber && (
                      <div>
                        <label
                          htmlFor="seating-pref"
                          className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1"
                        >
                          Preferred Seating
                        </label>
                        <select
                          id="seating-pref"
                          value={seatingPreference}
                          onChange={(e) => setSeatingPreference(e.target.value)}
                          className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3 py-2 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                        >
                          {SEATING_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label
                          htmlFor="guest-name"
                          className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1"
                        >
                          Your Name *
                        </label>
                        <input
                          id="guest-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Rohan Shah"
                          className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3 py-2 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="guest-phone"
                          className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="guest-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="10-digit mobile"
                          className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3 py-2 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-notes"
                        className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1"
                      >
                        Counter Note (Optional)
                      </label>
                      <input
                        id="order-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Table for 3, less sugar in cold coffee"
                        className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3 py-2 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-semibold text-stories-red">{errorMsg}</p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Sticky Footer for Cart Checkout */}
            {!activeTicket && items.length > 0 && (
              <div className="p-5 bg-white border-t border-stories-clay flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-stories-muted block">Payable at Counter</span>
                    <span className="text-[11px] font-semibold text-stories-jain">
                      No advance payment needed
                    </span>
                  </div>
                  <span className="font-mono text-xl font-extrabold text-stories-ink tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="preorder-checkout-form"
                  className="w-full py-3.5 rounded-full bg-stories-red hover:bg-stories-red-dark text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm"
                >
                  Confirm Pre-Order • Pay at Counter
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
