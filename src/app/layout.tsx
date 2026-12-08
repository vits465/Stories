import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  Space_Mono,
} from "next/font/google";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { PreOrderDrawer } from "@/components/PreOrderDrawer";
import { QuickOverlays } from "@/components/QuickModals";
import { CAFE_INFO } from "@/data/cafe";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const monoFont = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "STORIES Cafe | Where Every Story Begins — Piplod, Surat",
    template: "%s | STORIES Cafe Piplod, Surat",
  },
  description:
    "Specialty coffee, manual brews (V60, AeroPress, Chemex), sourdough open toast, Rosatella pasta, Neapolitan pizza, and artisan cheesecakes in Piplod, Surat. Pre-order online and pay at the counter.",
  keywords: [
    "Stories Cafe Surat",
    "Stories Cafe Piplod",
    "Coffee cafe near Iscon Mall Surat",
    "Jain pasta Surat",
    "Neapolitan pizza Piplod",
    "Biscoff frappe Surat",
    "Specialty coffee Surat",
  ],
};

const cafeJsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: CAFE_INFO.fullName,
  description:
    "Specialty coffee house & Italian sourdough kitchen in Piplod, Surat featuring V60 manual brews, Rosatella pasta, Neapolitan pizza, cheesecakes, and Jain-friendly options.",
  telephone: "+916353837452",
  priceRange: "₹800",
  servesCuisine: ["Coffee", "Italian", "Sourdough", "Desserts"],
  address: {
    "@type": "PostalAddress",
    streetAddress: CAFE_INFO.address,
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    postalCode: "395007",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CAFE_INFO.coordinates.lat,
    longitude: CAFE_INFO.coordinates.lng,
  },
  hasMap: CAFE_INFO.googleMapsCoordsUrl,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.3",
    ratingCount: "176",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body className="font-body bg-stories-cream text-stories-ink antialiased min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeJsonLd) }}
        />
        <MotionProvider>
          <Preloader />
          <Navbar />
          <main className="flex-1 pb-20 md:pb-0">{children}</main>
          <Footer />
          <PreOrderDrawer />
          <QuickOverlays />
        </MotionProvider>
      </body>
    </html>
  );
}
