"use client";

import Image from "next/image";
import { Clock, Leaf, Minus, Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/MotionPrimitives";
import { COMBO_DEALS, type ComboDeal } from "@/data/menu";
import { formatINR } from "@/lib/whatsapp";
import { usePreOrderStore } from "@/store/preorder-store";

function ComboCard({
  combo,
  priorityImage = false,
}: {
  combo: ComboDeal;
  priorityImage?: boolean;
}) {
  const addItem = usePreOrderStore((s) => s.addItem);
  const setBagOpen = usePreOrderStore((s) => s.setBagOpen);

  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [isJain, setIsJain] = useState(false);

  const handleAdd = () => {
    addItem(
      {
        id: combo.id,
        name: combo.name,
        basePrice: combo.price,
        image: combo.images[0],
        timing: combo.timing,
        isJain,
        addons: [],
      },
      qty
    );
    setBagOpen(true);
  };

  return (
    <article className="bg-white rounded-3xl border border-stories-clay/80 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Image Switcher */}
      <div className="lg:col-span-5 p-3 bg-stories-glow/60 flex flex-col gap-2.5">
        <div className="relative h-64 lg:h-full min-h-60 rounded-2xl overflow-hidden bg-stories-sand">
          <Image
            src={combo.images[imgIdx]}
            alt={combo.name}
            fill
            priority={priorityImage}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stories-red text-white text-[10px] font-bold uppercase tracking-wider">
            {combo.badge}
          </span>
        </div>

        {combo.images.length > 1 && (
          <div className="flex gap-2">
            {combo.images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setImgIdx(idx)}
                className={`relative w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                  imgIdx === idx
                    ? "border-stories-red scale-105"
                    : "border-white opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt={`${combo.name} view ${idx + 1}`}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-amber">
              {combo.subtitle}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stories-muted">
              <Clock className="w-3.5 h-3.5" />
              {combo.timing}
            </span>
          </div>

          <h2 className="font-display text-2xl font-extrabold uppercase text-stories-ink">
            {combo.name}
          </h2>

          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-2xl font-extrabold text-stories-red tabular-nums">
              {formatINR(combo.price)}
            </span>
            <span className="font-mono text-sm text-stories-muted line-through">
              {formatINR(combo.regularPrice)}
            </span>
            <span className="text-xs font-bold text-stories-jain">
              Save {formatINR(combo.regularPrice - combo.price)}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-stories-muted leading-relaxed">
            {combo.description}
          </p>

          <ul className="bg-stories-cream rounded-2xl border border-stories-clay/60 p-3 flex flex-col gap-1.5 text-xs font-semibold text-stories-ink">
            {combo.includes.map((inc) => (
              <li key={inc} className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-stories-amber shrink-0" />
                {inc}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 pt-2 border-t border-stories-clay/60">
          {combo.isJainAvailable && (
            <button
              type="button"
              onClick={() => setIsJain((v) => !v)}
              className={`self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                isJain
                  ? "bg-stories-jain text-white border-stories-jain"
                  : "bg-stories-cream text-stories-ink border-stories-clay hover:bg-stories-sand"
              }`}
            >
              <Leaf className="w-3.5 h-3.5" />
              {isJain ? "Jain Preparation Selected ✓" : "Make Combo Jain (J)"}
            </button>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full border border-stories-clay bg-stories-cream px-3 py-2">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease combo quantity"
                className="text-stories-ink hover:text-stories-red"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold tabular-nums min-w-[16px] text-center">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase combo quantity"
                className="text-stories-ink hover:text-stories-red"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 py-3 px-5 rounded-full bg-stories-red hover:bg-stories-red-dark text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm"
            >
              Pre-Order Combo • {formatINR(combo.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CombosClient() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <Reveal className="mb-10">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1.5">
          Curated Table Bundles
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-stories-ink">
          Stories Pairings &amp; Combos
        </h1>
        <p className="text-sm text-stories-muted mt-2 max-w-2xl">
          Handpicked coffee, cheesecake, pasta, and pizza pairings built for Piplod hangouts. Pre-order ahead and pay at the counter when you arrive.
        </p>
      </Reveal>

      <div className="flex flex-col gap-8">
        {COMBO_DEALS.map((combo, idx) => (
          <ComboCard key={combo.id} combo={combo} priorityImage={idx === 0} />
        ))}
      </div>
    </div>
  );
}
