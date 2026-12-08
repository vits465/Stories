"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Sparkles, X } from "lucide-react";
import { useState } from "react";
import {
  Reveal,
  ScrollScaleReveal,
} from "@/components/MotionPrimitives";
import { CAFE_INFO, CAFE_SPACES, GALLERY_PHOTOS, type GalleryPhoto } from "@/data/cafe";

const GALLERY_FILTERS: { id: "all" | "spaces" | "coffee" | "food"; label: string }[] = [
  { id: "all", label: "All Photos" },
  { id: "spaces", label: "Cafe Spaces" },
  { id: "coffee", label: "Coffee & Brew Bar" },
  { id: "food", label: "Kitchen & Cheesecakes" },
];

export function OurStoryClient() {
  const [filter, setFilter] = useState<"all" | "spaces" | "coffee" | "food">("all");
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  const photos =
    filter === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col">
      {/* Editorial Story Intro */}
      <section className="bg-gradient-to-b from-stories-glow via-stories-cream to-stories-cream border-b border-stories-clay/60 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-4">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-stories-clay text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red mb-3">
              <Coffee className="w-3.5 h-3.5 text-stories-amber" />
              {CAFE_INFO.shortAddress}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-stories-ink leading-none">
              Where Every Story{" "}
              <span className="text-stories-red block sm:inline">Begins</span>
            </h1>
            <p className="text-sm sm:text-base text-stories-muted max-w-2xl mx-auto mt-4 leading-relaxed">
              Hidden behind Iscon Mall beside Surat City Gymkhana, Stories Cafe turns a serene Piplod bungalow into a warm meeting house for manual-brew coffee lovers, late-evening pasta cravings, and unhurried conversations under the glowing moon wall.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Alternating Spaces Showcase */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 flex flex-col gap-16">
        {CAFE_SPACES.map((space, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <Reveal
              key={space.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 ${
                  reversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <ScrollScaleReveal>
                  <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-card-hover border-4 border-white bg-stories-sand">
                    <Image
                      src={space.image}
                      alt={space.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </ScrollScaleReveal>
              </div>

              <div
                className={`lg:col-span-6 flex flex-col items-start gap-3 ${
                  reversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stories-red/10 text-stories-red text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  {space.highlight}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stories-ink">
                  {space.title}
                </h2>
                <p className="text-xs font-bold uppercase tracking-wider text-stories-amber">
                  {space.subtitle}
                </p>
                <p className="text-sm text-stories-muted leading-relaxed">
                  {space.description}
                </p>
                <Link
                  href="/visit"
                  className="mt-2 px-5 py-2.5 rounded-full bg-stories-ink hover:bg-stories-red text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Reserve This Space →
                </Link>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* Filterable Cafe Photo Gallery */}
      <section className="bg-white border-t border-stories-clay/60 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1">
                Real Moments from Piplod
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stories-ink">
                Cafe Photo Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors ${
                    filter === f.id
                      ? "bg-stories-red text-white border-stories-red"
                      : "bg-stories-cream text-stories-ink border-stories-clay hover:bg-stories-sand"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={filter}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-stories-page"
          >
            {photos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightbox(photo)}
                className="group relative block w-full h-44 sm:h-64 rounded-2xl overflow-hidden bg-stories-sand border border-stories-clay/70 text-left"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stories-ink/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white leading-snug">
                  {photo.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightbox(null)}
              className="fixed inset-0 bg-stories-ink/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden bg-stories-cream rounded-3xl p-3 border border-stories-clay shadow-2xl"
            >
              <div className="shrink-0 flex items-center justify-between px-2 pb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-stories-ink truncate pr-2">
                  {lightbox.title}
                </span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close photo"
                  className="p-1.5 rounded-full bg-white border border-stories-clay text-stories-ink shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative w-full h-[55dvh] sm:h-[68dvh] rounded-2xl overflow-hidden bg-stories-ink">
                <Image
                  src={lightbox.src}
                  alt={lightbox.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
