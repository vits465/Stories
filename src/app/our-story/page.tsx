import type { Metadata } from "next";
import { OurStoryClient } from "@/components/OurStoryClient";

export const metadata: Metadata = {
  title: "Our Story & Cafe Spaces",
  description:
    "Discover the Glowing Moon Lounge, Storyteller Mural, Sunlit Glass Patio, and Espresso & Manual Brew Bar inside Stories Cafe at 21, Dimple Row House, Piplod, Surat.",
};

export default function OurStoryPage() {
  return <OurStoryClient />;
}
