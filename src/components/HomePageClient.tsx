"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Coffee,
  Flame,
  Leaf,
  MapPin,
  Minus,
  Moon,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { CustomizeItemModal } from "@/components/CustomizeItemModal";
import { MenuCard } from "@/components/MenuCard";
import {
  InfiniteMarquee,
  Reveal,
  ScrollParallax,
  ScrollScaleReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { CAFE_INFO, GUEST_REVIEWS } from "@/data/cafe";
import {
  BEST_SELLER_IDS,
  COMBO_DEALS,
  MENU_ITEMS,
  type MenuItem,
} from "@/data/menu";
import { formatINR } from "@/lib/whatsapp";
import { usePreOrderStore } from "@/store/preorder-store";

const HERO_BADGES = [
  { icon: Coffee, label: "100% Arabica & Manual Brews" },
  { icon: Store, label: "Pay at Counter Pre-Order" },
  { icon: UtensilsCrossed, label: "Sourdough & Neapolitan" },
  { icon: Leaf, label: "Jain Options Available" },
];

const FEATURED_CATEGORIES = [
  {
    title: "Coffee, Matcha & Ube",
    subtitle: "Espresso, Pour-Over, Matcha Lattes & Ube Specials",
    image: "/images/coffee-drinks/iced-espresso-layered.jpg",
    href: "/menu?category=matcha-ube",
  },
  {
    title: "Starters, Toast & Wraps",
    subtitle: "Avocado Open Toast, Bombay Grilled, Arancini & Wraps",
    image: "/images/products/san-avocado-open-toast/01.jpg",
    href: "/menu?category=around-the-clock",
  },
  {
    title: "Pizza, Pasta & Bowls",
    subtitle: "9\" Neapolitan Pizzas, Choice of Pasta, Bowls & Platters",
    image: "/images/food-desserts/pasta-skillet-cheesecake.jpg",
    href: "/menu?category=after-101-pm",
  },
];

export function HomePageClient() {
  const addItem = usePreOrderStore((s) => s.addItem);
  const setBagOpen = usePreOrderStore((s) => s.setBagOpen);

  const bestSellers = BEST_SELLER_IDS.map((id) =>
    MENU_ITEMS.find((m) => m.id === id)
  ).filter((m): m is MenuItem => Boolean(m));

  const [carouselPage, setCarouselPage] = useState(0);
  const itemsPerPage = 4;
  const maxPage = Math.max(0, Math.ceil(bestSellers.length / itemsPerPage) - 1);
  const visibleBestSellers = bestSellers.slice(
    carouselPage * itemsPerPage,
    carouselPage * itemsPerPage + itemsPerPage
  );

  const spotlightCombo = COMBO_DEALS[0];
  const [spotlightImgIdx, setSpotlightImgIdx] = useState(0);
  const [spotlightQty, setSpotlightQty] = useState(1);

  const [customizeTarget, setCustomizeTarget] = useState<MenuItem | null>(null);

  const handleAddSpotlightCombo = () => {
    addItem(
      {
        id: spotlightCombo.id,
        name: spotlightCombo.name,
        basePrice: spotlightCombo.price,
        image: spotlightCombo.images[0],
        timing: spotlightCombo.timing,
        isJain: false,
        addons: [],
      },
      spotlightQty
    );
    setBagOpen(true);
  };

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stories-glow via-stories-cream to-stories-cream border-b border-stories-clay/60">
        {/* Subtle Decorative Moon Aura (zero blur-filter GPU cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(223,154,56,0.18) 0%, rgba(223,154,56,0) 70%)",
          }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start gap-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-stories-clay shadow-sm text-[11px] font-bold uppercase tracking-wider text-stories-ink">
              <span className="inline-flex items-center gap-1 text-stories-amber">
                <Star className="w-3.5 h-3.5 fill-stories-amber text-stories-amber" />
                {CAFE_INFO.rating}
              </span>
              <span className="text-stories-clay">•</span>
              <span>Piplod, Surat</span>
              <span className="text-stories-clay hidden sm:inline">•</span>
              <span className="text-stories-red hidden sm:inline">Pay at Counter</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-stories-ink leading-[0.95]">
              Where Every{" "}
              <span className="text-stories-red block mt-1">Coffee Story</span>{" "}
              Begins.
            </h1>

            <p className="text-sm sm:text-base text-stories-muted leading-relaxed max-w-lg">
              Specialty espresso &amp; manual V60 brews, sourdough open toasts, creamy Rosatella pasta, and hand-stretched Neapolitan pizzas—tucked inside a calm Piplod bungalow behind Iscon Mall.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/menu"
                className="px-6 py-3.5 rounded-full bg-stories-red hover:bg-stories-red-dark text-white text-xs font-extrabold uppercase tracking-wider shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Pre-Order Menu
              </Link>
              <Link
                href="/visit"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-stories-sand border border-stories-clay text-stories-ink text-xs font-extrabold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-stories-red" />
                Visit &amp; Book Table
              </Link>
            </div>

            {/* 4 Circular USP Badges (Aligned with HTML Prototype Structure) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 w-full">
              {HERO_BADGES.map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.06, duration: 0.4 }}
                    className="flex flex-col items-center text-center gap-2 p-2.5 rounded-2xl bg-white/75 border border-stories-clay/60"
                  >
                    <div className="w-10 h-10 rounded-full border border-stories-ink/20 bg-stories-cream flex items-center justify-center text-stories-red">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-tight text-stories-ink leading-tight">
                      {badge.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Visual Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <ScrollParallax offset={18}>
              <div className="relative h-80 sm:h-[420px] rounded-3xl overflow-hidden shadow-card-hover border-4 border-white">
                <Image
                  src="/images/exterior/exterior-dusk-sign.jpg"
                  alt="Stories Cafe Piplod glowing bungalow exterior at dusk"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stories-ink/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-stories-amber block">
                      21, Dimple Row House • Piplod
                    </span>
                    <p className="font-display text-lg font-bold leading-tight">
                      Bungalow Courtyard &amp; Moon Lounge
                    </p>
                  </div>
                  <Link
                    href="/our-story"
                    className="shrink-0 px-3.5 py-1.5 rounded-full bg-white/95 text-stories-ink text-[11px] font-bold uppercase tracking-wider hover:bg-stories-amber hover:text-stories-ink transition-colors"
                  >
                    Tour Spaces →
                  </Link>
                </div>
              </div>
            </ScrollParallax>

            {/* Floating Coffee Inset */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 bg-white rounded-2xl p-2.5 pr-4 shadow-xl border border-stories-clay animate-stories-float">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                <Image
                  src="/images/food-desserts/biscoff-frappe-blueberry-cheesecake.jpg"
                  alt="Biscoff Frappe and Blueberry Cheesecake"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stories-red block">
                  Counter Pre-Order
                </span>
                <p className="text-xs font-extrabold text-stories-ink">
                  Skip the Wait • Pay on Arrival
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AMBIENT SCROLLING MARQUEE STRIP */}
      <InfiniteMarquee
        items={[
          "100% Specialty Arabica",
          "V60 & AeroPress Brews",
          "Rosatella Pasta (Jain)",
          "After 1:01 PM Neapolitan Pizza",
          "Lotus Biscoff Frappe",
          "Moon Wall Lounge • Piplod",
          "Pre-Order & Pay at Counter",
        ]}
      />

      {/* BEST SELLERS CAROUSEL SECTION */}
      <section id="bestsellers" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 w-full">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1">
              Piplod Crowd Favorites
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stories-ink">
              Best Sellers
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/menu"
              className="text-xs font-bold uppercase tracking-wider text-stories-muted hover:text-stories-red mr-2 transition-colors"
            >
              View All Menu →
            </Link>
            <button
              type="button"
              onClick={() => setCarouselPage((p) => (p === 0 ? maxPage : p - 1))}
              aria-label="Previous best sellers"
              className="w-9 h-9 rounded-full bg-stories-ink hover:bg-stories-red text-white flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCarouselPage((p) => (p === maxPage ? 0 : p + 1))}
              aria-label="Next best sellers"
              className="w-9 h-9 rounded-full bg-stories-ink hover:bg-stories-red text-white flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={carouselPage}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          >
            {visibleBestSellers.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                onCustomize={(selected) => setCustomizeTarget(selected)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* OUR USPs (3 Circular Signature Icons) */}
      <section className="bg-stories-sand/70 border-y border-stories-clay/60 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <Reveal>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1">
              Crafted in Surat
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stories-ink mb-10">
              Why Stories Cafe
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <StaggerItem className="flex flex-col items-center gap-3 p-4">
              <div className="w-20 h-20 rounded-full bg-stories-red/10 border border-stories-red/20 flex items-center justify-center text-stories-red">
                <Coffee className="w-8 h-8" />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-ink">
                Espresso &amp; Manual Brews
              </h3>
              <p className="text-xs text-stories-muted max-w-xs leading-relaxed">
                Fresh double-shot espresso, Lotus Biscoff frappes, and Hario V60, AeroPress &amp; Chemex pours.
              </p>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center gap-3 p-4">
              <div className="w-20 h-20 rounded-full bg-stories-amber/15 border border-stories-amber/30 flex items-center justify-center text-stories-espresso">
                <Flame className="w-8 h-8 text-stories-amber" />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-ink">
                Sourdough &amp; Neapolitan Kitchen
              </h3>
              <p className="text-xs text-stories-muted max-w-xs leading-relaxed">
                All-day sourdough toasts &amp; sandwiches plus our famous After 1:01 PM pizzas &amp; Rosatella pasta—with Jain options.
              </p>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center gap-3 p-4">
              <div className="w-20 h-20 rounded-full bg-stories-ink/10 border border-stories-ink/15 flex items-center justify-center text-stories-ink">
                <Moon className="w-8 h-8" />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-ink">
                Moon Lounge &amp; Bungalow Vibe
              </h3>
              <p className="text-xs text-stories-muted max-w-xs leading-relaxed">
                Plush leather seating under our glowing moon wall, chess boards, typewriter mural, and glass patio.
              </p>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* OUR CATEGORIES */}
      <section id="categories" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center w-full">
        <Reveal>
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1">
            Browse By Craving
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stories-ink mb-10">
            Our Categories
          </h2>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_CATEGORIES.map((cat) => (
            <StaggerItem key={cat.title}>
              <Link
                href={cat.href}
                className="group flex flex-col items-center gap-3 bg-white p-3 pb-5 rounded-3xl border border-stories-clay/70 shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-stories-sand">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-stories-ink mt-1 group-hover:text-stories-red transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-stories-muted px-3">{cat.subtitle}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* PRODUCT / COMBO OF THE MONTH SPOTLIGHT */}
      <section id="product-month" className="bg-white border-y border-stories-clay/60 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center mb-10">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1">
                {spotlightCombo.subtitle}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stories-ink">
                Stories Pairing Spotlight
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Gallery Switcher */}
            <ScrollScaleReveal className="lg:col-span-6 flex flex-col gap-3">
              <div className="relative rounded-3xl overflow-hidden bg-stories-glow p-3 border border-stories-amber/30 shadow-card">
                <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={spotlightCombo.images[spotlightImgIdx]}
                      initial={{ opacity: 0.3, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.25 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={spotlightCombo.images[spotlightImgIdx]}
                        alt={spotlightCombo.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {spotlightCombo.images.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setSpotlightImgIdx(idx)}
                    aria-label={`View combo photo ${idx + 1}`}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      spotlightImgIdx === idx
                        ? "border-stories-red scale-105 shadow-sm"
                        : "border-stories-clay opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgSrc}
                      alt={`Combo preview ${idx + 1}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </ScrollScaleReveal>

            {/* Combo Details */}
            <div className="lg:col-span-6 flex flex-col items-start gap-4">
              <span className="px-3 py-1 rounded-full bg-stories-red/10 text-stories-red text-[11px] font-extrabold uppercase tracking-wider">
                {spotlightCombo.badge}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-stories-ink">
                {spotlightCombo.name}
              </h3>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-extrabold text-stories-red tabular-nums">
                  {formatINR(spotlightCombo.price)}
                </span>
                <span className="font-mono text-sm text-stories-muted line-through">
                  {formatINR(spotlightCombo.regularPrice)}
                </span>
              </div>

              <p className="text-sm text-stories-muted leading-relaxed">
                {spotlightCombo.description}
              </p>

              <ul className="flex flex-col gap-1.5 text-xs font-semibold text-stories-ink bg-stories-cream border border-stories-clay/80 rounded-2xl p-3.5 w-full">
                {spotlightCombo.includes.map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-stories-amber shrink-0" />
                    {line}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 w-full pt-1">
                <div className="inline-flex items-center gap-4 px-4 py-2.5 rounded-full border border-stories-clay bg-stories-cream">
                  <button
                    type="button"
                    onClick={() => setSpotlightQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease combo quantity"
                    className="text-stories-ink hover:text-stories-red"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-bold tabular-nums min-w-[16px] text-center">
                    {spotlightQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSpotlightQty((q) => q + 1)}
                    aria-label="Increase combo quantity"
                    className="text-stories-ink hover:text-stories-red"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddSpotlightCombo}
                  className="flex-1 py-3.5 px-6 rounded-full bg-stories-red hover:bg-stories-red-dark text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm"
                >
                  Pre-Order Combo • {formatINR(spotlightCombo.price * spotlightQty)}
                </button>
              </div>

              <Link
                href="/combos"
                className="text-xs font-bold uppercase tracking-wider text-stories-ink hover:text-stories-red underline underline-offset-4"
              >
                Explore All 4 Stories Combos →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AMBIENCE PREVIEW + GUEST REVIEWS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 w-full">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1">
              Piplod Hangout Vibe
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-stories-ink">
              Inside Our Spaces
            </h2>
          </div>
          <Link
            href="/our-story"
            className="text-xs font-bold uppercase tracking-wider text-stories-red hover:underline"
          >
            Full Gallery &amp; Story →
          </Link>
        </div>

        <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {[
            { src: "/images/interior/interior-moon-lounge.jpg", label: "Moon Wall Lounge" },
            { src: "/images/interior/interior-typewriter-mural.jpg", label: "Typewriter Mural" },
            { src: "/images/coffee-drinks/espresso-extraction.jpg", label: "Espresso Bar" },
            { src: "/images/interior/interior-patio-glass.jpg", label: "Glass Patio" },
          ].map((shot) => (
            <StaggerItem key={shot.label}>
              <Link
                href="/our-story"
                className="group relative block h-52 sm:h-64 rounded-2xl overflow-hidden bg-stories-sand border border-stories-clay/60"
              >
                <Image
                  src={shot.src}
                  alt={shot.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stories-ink/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white">
                  {shot.label}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Reviews Row */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUEST_REVIEWS.map((review) => (
            <StaggerItem
              key={review.id}
              className="bg-white rounded-2xl border border-stories-clay/80 p-5 shadow-card flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-1 text-stories-amber mb-2">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-stories-amber" />
                  ))}
                </div>
                <p className="text-xs text-stories-ink leading-relaxed">
                  “{review.quote}”
                </p>
              </div>
              <div className="pt-3 border-t border-stories-clay/60 flex items-center justify-between text-[11px]">
                <span className="font-bold text-stories-ink">{review.author}</span>
                <span className="text-stories-muted">{review.ordered}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 3-COLUMN VISIT & PRE-ORDER TRUST BAR */}
      <section className="border-t border-stories-clay bg-stories-sand/70 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <Store className="w-7 h-7 text-stories-red" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-ink">
              Pay at Counter Pre-Order
            </h3>
            <p className="text-xs text-stories-muted max-w-xs">
              Order ahead for pickup or dine-in arrival at 21, Dimple Row House—no online payment fee.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Clock className="w-7 h-7 text-stories-red" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-ink">
              Visit &amp; Timings
            </h3>
            <p className="text-xs text-stories-muted max-w-xs">
              {CAFE_INFO.hoursSummary}. Behind Iscon Mall, beside Surat Gymkhana.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Phone className="w-7 h-7 text-stories-red" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-ink">
              Direct Counter &amp; Maps
            </h3>
            <p className="text-xs text-stories-muted max-w-xs">
              Call{" "}
              <a href={`tel:${CAFE_INFO.phoneRaw}`} className="font-bold text-stories-red underline">
                {CAFE_INFO.phoneDisplay}
              </a>{" "}
              or{" "}
              <Link href="/visit" className="font-bold text-stories-ink underline">
                view map &amp; book a table
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CustomizeItemModal
        item={customizeTarget}
        onClose={() => setCustomizeTarget(null)}
      />
    </div>
  );
}
