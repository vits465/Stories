import type { Metadata } from "next";
import { VisitClient } from "@/components/VisitClient";

export const metadata: Metadata = {
  title: "Visit Us & Table Booking",
  description:
    "Find Stories Cafe at 21, Dimple Row House, beside Surat City Gymkhana, behind Iscon Mall, Piplod, Surat. Directions, timings, and WhatsApp table reservations.",
};

export default function VisitPage() {
  return <VisitClient />;
}
