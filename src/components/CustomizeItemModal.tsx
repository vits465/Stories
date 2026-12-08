"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Flame, Images, Leaf, Minus, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  ADDON_GROUPS,
  type AddonOption,
  type MenuItem,
  type VariantOption,
} from "@/data/menu";
import { formatINR } from "@/lib/whatsapp";
import { usePreOrderStore } from "@/store/preorder-store";

export function CustomizeItemModal({
  item,
  onClose,
}: {
  item: MenuItem | null;
  onClose: () => void;
}) {
  const addItem = usePreOrderStore((s) => s.addItem);
  const setBagOpen = usePreOrderStore((s) => s.setBagOpen);

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<VariantOption | null>(null);
  const [isJain, setIsJain] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => {
    setImgIdx(0);
    setSelectedVariant(item?.variantGroup?.options[0] ?? null);
    setIsJain(false);
    setSelectedAddons([]);
    setQty(1);
    setNote("");
  }, [item]);

  if (!item) return null;

  const photos = item.images?.length ? item.images : [item.image];
  const addonsList = item.addonGroup ? ADDON_GROUPS[item.addonGroup] : [];
  const variantDelta = selectedVariant?.priceDelta ?? 0;
  const addonsSum = selectedAddons.reduce((s, a) => s + a.price, 0);
  const unitPrice = item.price + variantDelta + addonsSum;
  const total = unitPrice * qty;

  const toggleAddon = (addon: AddonOption) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleAdd = () => {
    const finalName = selectedVariant
      ? `${item.name} (${selectedVariant.name})`
      : item.name;
    const itemIdWithVariant = selectedVariant
      ? `${item.id}::${selectedVariant.id}`
      : item.id;

    addItem(
      {
        id: itemIdWithVariant,
        name: finalName,
        basePrice: item.price + variantDelta,
        image: photos[0],
        timing: item.timing,
        isJain,
        addons: selectedAddons,
        note,
      },
      qty
    );
    onClose();
    setBagOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label={`Customize ${item.name}`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stories-ink/60"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.18 }}
          className="relative z-10 w-full max-w-md max-h-[90dvh] flex flex-col bg-stories-cream rounded-3xl overflow-hidden shadow-2xl border border-stories-clay"
        >
          {/* Main Hero Image */}
          <div className="relative h-40 sm:h-48 w-full shrink-0 bg-stories-sand">
            <Image
              src={photos[imgIdx]}
              alt={`${item.name} — view ${imgIdx + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customization modal"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-stories-ink flex items-center justify-center shadow-md hover:bg-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-full bg-stories-ink/85 text-white text-[10px] font-bold uppercase tracking-wider">
                {item.timing}
              </span>
              {item.isJainAvailable && (
                <span className="px-2.5 py-1 rounded-full bg-stories-jain text-white text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                  <Leaf className="w-3 h-3" /> Jain (J)
                </span>
              )}
              {item.isSpicy && (
                <span className="px-2.5 py-1 rounded-full bg-stories-red text-white text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                  <Flame className="w-3 h-3" /> Spicy
                </span>
              )}
            </div>

            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[10px] font-mono font-bold inline-flex items-center gap-1">
              <Images className="w-3 h-3" />
              {imgIdx + 1} / {photos.length}
            </span>
          </div>

          {/* 3-Photo Interactive Thumbnail Strip */}
          {photos.length > 1 && (
            <div className="shrink-0 flex items-center gap-2 px-5 pt-2.5 bg-stories-cream">
              {photos.map((src, idx) => (
                <button
                  key={`${item.id}-modal-thumb-${src}-${idx}`}
                  type="button"
                  onClick={() => setImgIdx(idx)}
                  aria-label={`View photo ${idx + 1} of ${item.name}`}
                  className={`relative flex-1 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                    imgIdx === idx
                      ? "border-stories-red shadow-sm scale-[1.02]"
                      : "border-stories-clay/60 opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${item.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 flex flex-col gap-3.5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold text-stories-ink">
                  {item.name}
                </h3>
                <span className="font-mono text-base font-extrabold text-stories-red shrink-0">
                  {formatINR(item.price + variantDelta)}
                </span>
              </div>
              <p className="text-xs text-stories-muted mt-1 leading-relaxed">
                {item.description}
              </p>
              {item.isGlareEstimated && (
                <p className="text-[11px] text-stories-espresso bg-stories-glow border border-stories-amber/30 rounded-xl px-2.5 py-1.5 mt-2">
                  * Menu card glare obscured this digit slightly—exact bar rate verified at counter.
                </p>
              )}
            </div>

            {/* Printed Board Variant Choice (e.g. Sauces, Roast, Flavor, Mixer) */}
            {item.variantGroup && (
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-stories-ink block mb-2">
                  {item.variantGroup.label}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {item.variantGroup.options.map((opt) => {
                    const active = selectedVariant?.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedVariant(opt)}
                        className={`px-3 py-2 rounded-xl border text-xs text-left transition-colors flex items-center justify-between gap-1 ${
                          active
                            ? "bg-stories-ink text-white border-stories-ink font-bold"
                            : "bg-white text-stories-ink border-stories-clay/80 hover:bg-stories-sand/60"
                        }`}
                      >
                        <span className="truncate">{opt.name}</span>
                        {opt.priceDelta ? (
                          <span className="font-mono text-[10px] shrink-0">
                            +{formatINR(opt.priceDelta)}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {item.isJainAvailable && (
              <div className="bg-white rounded-2xl border border-stories-clay/80 p-3 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-stories-ink block">
                    Prepare as Jain (J)
                  </span>
                  <span className="text-[11px] text-stories-muted">
                    No onion, no garlic, no root veggies
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isJain}
                  onClick={() => setIsJain((v) => !v)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    isJain
                      ? "bg-stories-jain text-white"
                      : "bg-stories-sand text-stories-ink hover:bg-stories-clay"
                  }`}
                >
                  {isJain ? "Jain Selected ✓" : "Select Jain"}
                </button>
              </div>
            )}

            {addonsList.length > 0 && (
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-stories-ink block mb-2">
                  Printed Menu Add-Ons (Optional)
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {addonsList.map((addon) => {
                    const checked = selectedAddons.some((a) => a.id === addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs transition-colors ${
                          checked
                            ? "bg-stories-red/5 border-stories-red text-stories-ink font-semibold"
                            : "bg-white border-stories-clay/80 text-stories-ink hover:bg-stories-sand/60"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              checked
                                ? "bg-stories-red border-stories-red text-white"
                                : "border-stories-muted/40"
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          {addon.name}
                        </span>
                        <span className="font-mono text-stories-muted">
                          +{formatINR(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="item-custom-note"
                className="text-xs font-extrabold uppercase tracking-wider text-stories-ink block mb-1.5"
              >
                Special Request
              </label>
              <input
                id="item-custom-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Less ice, extra crisp, mild spice..."
                className="w-full rounded-xl border border-stories-clay bg-white px-3 py-2 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
              />
            </div>
          </div>

          <div className="shrink-0 px-5 py-3.5 bg-white border-t border-stories-clay flex items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full border border-stories-clay bg-stories-cream px-3 py-2">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-stories-ink hover:text-stories-red"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold tabular-nums min-w-[20px] text-center">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="text-stories-ink hover:text-stories-red"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 py-3 px-4 rounded-full bg-stories-red hover:bg-stories-red-dark text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm"
            >
              Add to Pre-Order • {formatINR(total)}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
