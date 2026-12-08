"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Coffee,
  FileText,
  Leaf,
  QrCode,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { CustomizeItemModal } from "@/components/CustomizeItemModal";
import { MenuCard } from "@/components/MenuCard";
import { Reveal } from "@/components/MotionPrimitives";
import {
  CATEGORY_TABS,
  MENU_BOOK_TABS,
  MENU_ITEMS,
  type MenuBook,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";
import { usePreOrderStore } from "@/store/preorder-store";

function normalizeCategoryParam(raw: string | null): {
  book: "all" | MenuBook;
  category: "all" | MenuCategory;
} {
  if (!raw || raw === "all") return { book: "all", category: "all" };
  if (raw === "coffee-brews") return { book: "coffee", category: "hot-coffee" };
  if (raw === "desserts") return { book: "coffee", category: "frappes-shakes" };
  const match = CATEGORY_TABS.find((t) => t.id === raw);
  if (match) return { book: match.menuBook, category: match.id };
  return { book: "all", category: "all" };
}

export function MenuPageClient() {
  const searchParams = useSearchParams();
  const initialRawCat = searchParams.get("category");
  const initialJain = searchParams.get("jain") === "true";
  const tableParam = searchParams.get("table") || searchParams.get("t");

  const tableNumber = usePreOrderStore((s) => s.tableNumber);
  const setTableNumber = usePreOrderStore((s) => s.setTableNumber);

  const initialParsed = normalizeCategoryParam(initialRawCat);
  const [activeBook, setActiveBook] = useState<"all" | MenuBook>(initialParsed.book);
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategory>(
    initialParsed.category
  );
  const [jainOnly, setJainOnly] = useState(initialJain);
  const [bestSellerOnly, setBestSellerOnly] = useState(false);
  const [recommendedOnly, setRecommendedOnly] = useState(false);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [customizeItem, setCustomizeItem] = useState<MenuItem | null>(null);
  const [showPrintedMenu, setShowPrintedMenu] = useState(false);
  const [printedTab, setPrintedTab] = useState<MenuBook>("coffee");

  useEffect(() => {
    const parsed = normalizeCategoryParam(initialRawCat);
    setActiveBook(parsed.book);
    setActiveCategory(parsed.category);
    if (initialJain) {
      setJainOnly(true);
    }
    if (tableParam && tableParam.trim()) {
      setTableNumber(tableParam.trim());
    }
  }, [initialRawCat, initialJain, tableParam, setTableNumber]);

  const visibleCategoryTabs = useMemo(() => {
    if (activeBook === "all") return CATEGORY_TABS;
    return CATEGORY_TABS.filter(
      (t) => t.id === "all" || t.menuBook === activeBook
    );
  }, [activeBook]);

  const handleBookSwitch = (nextBook: "all" | MenuBook) => {
    setActiveBook(nextBook);
    setActiveCategory("all");
  };

  const filteredItems = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeBook !== "all" && item.menuBook !== activeBook) return false;
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (jainOnly && !item.isJainAvailable) return false;
      if (bestSellerOnly && !item.isBestSeller) return false;
      if (recommendedOnly && !item.isRecommended) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [
    activeBook,
    activeCategory,
    jainOnly,
    bestSellerOnly,
    recommendedOnly,
    deferredSearch,
  ]);

  const groupedSections = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of filteredItems) {
      const existing = map.get(item.section) ?? [];
      existing.push(item);
      map.set(item.section, existing);
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Page Hero Header */}
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-stories-clay">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-stories-amber" />
            120 Complete Coffee &amp; Food Items • Pay at Counter
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-stories-ink">
            Stories Menu
          </h1>
          <p className="text-sm text-stories-muted mt-2 max-w-2xl">
            Every brew, Matcha, Ube Special, mocktail, appetizer, sandwich, wrap,{" "}
            <span className="font-semibold text-stories-ink">9&quot; Neapolitan pizza</span>, pasta, rice bowl &amp; platter from our printed boards. Tap any card to view 3 photos and customize add-ons.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPrintedMenu(true)}
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-stories-clay text-xs font-bold uppercase tracking-wider text-stories-ink hover:bg-stories-sand transition-colors shadow-sm"
        >
          <FileText className="w-4 h-4 text-stories-red" />
          View Printed Menu Cards
        </button>
      </Reveal>

      {tableNumber && (
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-stories-glow border border-stories-amber/40 px-4 py-3 text-xs">
          <div className="flex items-center gap-2.5 text-stories-ink font-bold">
            <QrCode className="w-4 h-4 text-stories-red shrink-0" />
            <span>
              Dine-In Table #{tableNumber} Active — Pick your items below and send straight to the counter (Pay at Counter).
            </span>
          </div>
          <button
            type="button"
            onClick={() => setTableNumber(null)}
            className="text-[11px] font-bold text-stories-muted hover:text-stories-red underline shrink-0"
          >
            Exit Table Mode
          </button>
        </div>
      )}

      {/* Non-sticky Menu Book, Search & Dietary Controls */}
      <div className="pt-5 pb-3 border-b border-stories-clay/50 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {MENU_BOOK_TABS.map((b) => {
              const active = activeBook === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleBookSwitch(b.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-stories-ink text-white shadow-sm"
                      : "bg-stories-sand text-stories-ink hover:bg-stories-clay"
                  }`}
                >
                  {b.id === "coffee" && <Coffee className="w-3.5 h-3.5 text-stories-amber" />}
                  {b.id === "food" && (
                    <UtensilsCrossed className="w-3.5 h-3.5 text-stories-amber" />
                  )}
                  {b.label}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] font-mono text-stories-muted">
            {filteredItems.length} items shown
          </span>
        </div>

        {/* Search + Highlight/Dietary Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stories-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Espresso, Ube, Matcha, Burrito Bowl, Pizza..."
              className="w-full pl-10 pr-9 py-2 rounded-full bg-white border border-stories-clay text-xs text-stories-ink placeholder:text-stories-muted focus:outline-none focus:border-stories-red"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stories-muted hover:text-stories-ink"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setBestSellerOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                bestSellerOnly
                  ? "bg-stories-red text-white border-stories-red"
                  : "bg-white text-stories-ink border-stories-clay hover:bg-stories-sand"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Best Sellers
            </button>

            <button
              type="button"
              onClick={() => setRecommendedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                recommendedOnly
                  ? "bg-stories-amber text-stories-ink border-stories-amber"
                  : "bg-white text-stories-ink border-stories-clay hover:bg-stories-sand"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Recommended
            </button>

            <button
              type="button"
              onClick={() => setJainOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                jainOnly
                  ? "bg-stories-jain text-white border-stories-jain"
                  : "bg-white text-stories-ink border-stories-clay hover:bg-stories-sand"
              }`}
            >
              <Leaf className="w-3.5 h-3.5" />
              Jain (J)
            </button>
          </div>
        </div>
      </div>

      {/* Compact Sticky Category Tabs Bar (~52px mobile & desktop) */}
      <div className="sticky top-16 z-30 bg-stories-cream/[0.98] py-2.5 border-b border-stories-clay/60 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {visibleCategoryTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors duration-150 ${
                  active
                    ? "bg-stories-red text-white shadow-sm"
                    : "text-stories-ink bg-white border border-stories-clay hover:bg-stories-sand"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="pt-8 flex flex-col gap-12">
        {groupedSections.length === 0 ? (
          <div className="bg-white rounded-3xl border border-stories-clay p-12 text-center flex flex-col items-center gap-3">
            <p className="text-sm font-bold text-stories-ink">
              No dishes match your active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveBook("all");
                setActiveCategory("all");
                setJainOnly(false);
                setBestSellerOnly(false);
                setRecommendedOnly(false);
                setSearch("");
              }}
              className="px-5 py-2 rounded-full bg-stories-red text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          groupedSections.map(([sectionName, sectionItems]) => (
            <section
              key={sectionName}
              style={{ contentVisibility: "auto", containIntrinsicSize: "420px" }}
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-stories-ink">
                    {sectionName}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-stories-sand text-[11px] font-mono font-bold text-stories-muted">
                    {sectionItems.length}
                  </span>
                </div>
                {sectionItems[0]?.timing === "After 1:01 PM" && (
                  <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-stories-glow text-stories-espresso border border-stories-amber/30">
                    Served After 1:01 PM
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
                {sectionItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onCustomize={setCustomizeItem}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Transparent Pricing Note */}
      <p className="mt-12 text-[11px] text-stories-muted text-center border-t border-stories-clay/60 pt-6">
        Prices match Stories Cafe&apos;s current printed Coffee &amp; Food Menu boards (*2 sandwich prices under card flash glare can be confirmed at counter). Add-ons: Coffee Flavours ₹40, Nutella/Biscoff ₹60, Berries ₹60, Plant-Based Milk ₹80; Food Pizza Topping/Tortilla/Dips ₹50, Garlic Pita ₹100, Burrata ₹120. GST as applicable. Pay at Counter.
      </p>

      {/* Printed Coffee & Food Menu Boards Modal */}
      <AnimatePresence>
        {showPrintedMenu && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrintedMenu(false)}
              className="fixed inset-0 bg-stories-ink/75"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 max-w-3xl w-full max-h-[90dvh] flex flex-col overflow-hidden bg-stories-cream rounded-3xl shadow-2xl border border-stories-clay p-4"
            >
              <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPrintedTab("coffee")}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors ${
                      printedTab === "coffee"
                        ? "bg-stories-red text-white"
                        : "bg-white border border-stories-clay text-stories-ink"
                    }`}
                  >
                    Coffee Menu Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrintedTab("food")}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors ${
                      printedTab === "food"
                        ? "bg-stories-red text-white"
                        : "bg-white border border-stories-clay text-stories-ink"
                    }`}
                  >
                    Food Menu Card
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPrintedMenu(false)}
                  aria-label="Close printed menu"
                  className="p-1.5 rounded-full bg-white border border-stories-clay text-stories-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative w-full h-[58dvh] sm:h-[68dvh] rounded-2xl overflow-hidden bg-stories-sand">
                <Image
                  src={
                    printedTab === "coffee"
                      ? "/images/menu/coffee-menu-card.jpg"
                      : "/images/menu/food-menu-card.jpg"
                  }
                  alt={
                    printedTab === "coffee"
                      ? "Stories Cafe Printed Coffee Menu Card"
                      : "Stories Cafe Printed Food Menu Card"
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CustomizeItemModal
        item={customizeItem}
        onClose={() => setCustomizeItem(null)}
      />
    </div>
  );
}
