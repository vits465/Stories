import type { Metadata } from "next";
import { CombosClient } from "@/components/CombosClient";

export const metadata: Metadata = {
  title: "Combos & Table Bundles",
  description:
    "Save on curated Stories Cafe pairings in Piplod, Surat — Biscoff Frappe & Cheesecake, Rosatella Pasta Duo, and Neapolitan Pizza table combos.",
};

export default function CombosPage() {
  return <CombosClient />;
}
