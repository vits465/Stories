"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Images,
  Leaf,
  Plus,
  SlidersHorizontal,
} from "lucide-react";
import { memo, useState, type MouseEvent } from "react";
import type { MenuItem } from "@/data/menu";
import { formatINR } from "@/lib/whatsapp";
import { usePreOrderStore } from "@/store/preorder-store";

export const MenuCard = memo(function MenuCard({
  item,
  onCustomize,
}: {
  item: MenuItem;
  onCustomize: (item: MenuItem) => void;
}) {
  const addItem = usePreOrderStore((s) => s.addItem);
  const photos = item.images?.length ? item.images : [item.image];
  const [imgIdx, setImgIdx] = useState(0);

  const hasCustomization = Boolean(
    item.variantGroup || item.addonGroup || item.isJainAvailable
  );

  const handleQuickAdd = () => {
    if (hasCustomization) {
      onCustomize(item);
      return;
    }
    addItem(
      {
        id: item.id,
        name: item.name,
        basePrice: item.price,
        image: photos[0],
        timing: item.timing,
        isJain: false,
        addons: [],
      },
      1
    );
  };

  const stepPhoto = (e: MouseEvent, delta: number) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev + delta + photos.length) % photos.length);
  };

  return (
    <article className="group bg-white rounded-2xl border border-stories-clay/80 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        <div
          onClick={() => onCustomize(item)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onCustomize(item);
            }
          }}
          aria-label={`View ${item.name} photos and options`}
          className="relative h-52 w-full bg-stories-sand overflow-hidden cursor-pointer"
        >
          <Image
            src={photos[imgIdx]}
            alt={`${item.name} — photo ${imgIdx + 1}`}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Top Left Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 pointer-events-none">
            {item.tag && (
              <span
                className={`px-2.5 py-0.5 rounded-full text-white text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                  item.isBestSeller
                    ? "bg-stories-red"
                    : item.isRecommended
                    ? "bg-stories-amber text-stories-ink"
                    : "bg-stories-espresso"
                }`}
              >
                {item.tag}
              </span>
            )}
            {item.timing === "After 1:01 PM" && (
              <span className="px-2 py-0.5 rounded-full bg-stories-ink/85 text-stories-cream text-[10px] font-semibold">
                After 1:01 PM
              </span>
            )}
          </div>

          {/* Top Right Dietary Icons */}
          <div className="absolute top-2.5 right-2.5 flex gap-1 pointer-events-none">
            {item.isJainAvailable && (
              <span
                title="Jain Option Available (J)"
                className="w-6 h-6 rounded-full bg-white/95 text-stories-jain flex items-center justify-center shadow-sm"
              >
                <Leaf className="w-3.5 h-3.5" />
              </span>
            )}
            {item.isSpicy && (
              <span
                title="Spicy"
                className="w-6 h-6 rounded-full bg-white/95 text-stories-red flex items-center justify-center shadow-sm"
              >
                <Flame className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {/* Prev / Next Mini Arrows */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => stepPhoto(e, -1)}
                aria-label={`Previous photo of ${item.name}`}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stories-ink/70 text-white flex items-center justify-center opacity-85 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 hover:bg-stories-red transition-all shadow"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => stepPhoto(e, 1)}
                aria-label={`Next photo of ${item.name}`}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stories-ink/70 text-white flex items-center justify-center opacity-85 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 hover:bg-stories-red transition-all shadow"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Bottom Photo Switcher Bar (2-3 images per product) */}
          {photos.length > 1 && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent px-3 py-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/55 text-white text-[10px] font-mono font-bold">
                <Images className="w-3 h-3" />
                {imgIdx + 1}/{photos.length}
              </span>
              <div className="flex items-center gap-1">
                {photos.map((src, i) => (
                  <button
                    key={`${item.id}-dot-${src}-${i}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setImgIdx(i);
                    }}
                    aria-label={`Show photo ${i + 1} of ${item.name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      imgIdx === i ? "w-4 bg-white" : "w-1.5 bg-white/55 hover:bg-white/90"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-extrabold text-stories-ink leading-snug">
              {item.name}
            </h3>
            <span className="font-mono text-sm font-extrabold text-stories-red shrink-0 tabular-nums">
              {formatINR(item.price)}
              {item.isGlareEstimated ? "*" : ""}
            </span>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-stories-amber">
            {item.section}
          </p>
          <p className="text-xs text-stories-muted leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={handleQuickAdd}
          className="flex-1 py-2.5 px-4 rounded-full bg-stories-ink hover:bg-stories-red active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5"
        >
          {hasCustomization ? (
            <>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Customize &amp; Add
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              Pre-Order
            </>
          )}
        </button>
      </div>
    </article>
  );
});
