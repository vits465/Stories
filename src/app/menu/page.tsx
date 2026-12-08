import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuPageClient } from "@/components/MenuPageClient";

export const metadata: Metadata = {
  title: "Full Menu & Pre-Order",
  description:
    "Browse Stories Cafe's menu in Piplod, Surat: Sourdough open toast, sandwiches, Rosatella pasta, Neapolitan pizza, specialty V60/AeroPress coffees, and cheesecakes with Jain options.",
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-6 py-16 text-sm text-stories-muted">
          Loading Stories Cafe menu...
        </div>
      }
    >
      <MenuPageClient />
    </Suspense>
  );
}
