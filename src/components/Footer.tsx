"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";

export function Footer() {
  if (usePathname() === "/") {
    return (
      <footer className="coffee-footer">
        <div className="brew-wrap">
          <h2>Stories Cafe</h2>
          <div className="footer-links">
            <div><Link href="/menu">Menu</Link><Link href="/menu?category=hot-coffee">Hot drinks</Link><Link href="/combos">Combos</Link></div>
            <div><Link href="/visit">Find us</Link><span>{CAFE_INFO.hoursSummary}</span><span>{CAFE_INFO.shortAddress}</span></div>
            <div><Link href="/our-story">Our story</Link><a href={`tel:+${CAFE_INFO.phoneRaw}`}>Call the café</a><a href={`mailto:${CAFE_INFO.email}`}>Email us</a></div>
          </div>
        </div>
      </footer>
    );
  }
  return (
    <footer className="bg-stories-ink text-stories-cream border-t border-white/10 pt-14 pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand & Address */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <div className="inline-flex bg-stories-cream px-3 py-2 rounded-xl self-start">
            <Image
              src="/images/brand/logo-stories.png"
              alt="STORIES Cafe"
              width={130}
              height={41}
              className="h-8 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-stories-cream/75 leading-relaxed mt-1">
            {CAFE_INFO.address}
          </p>
          <div className="flex flex-col gap-1.5 text-xs text-stories-cream/85 pt-1">
            <a
              href={`tel:${CAFE_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 hover:text-stories-amber transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-stories-amber" />
              {CAFE_INFO.phoneDisplay}
            </a>
            <a
              href={`mailto:${CAFE_INFO.email}`}
              className="inline-flex items-center gap-2 hover:text-stories-amber transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-stories-amber" />
              {CAFE_INFO.email}
            </a>
            <a
              href={CAFE_INFO.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-stories-amber transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-stories-amber" />
              Open in Google Maps
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2 flex flex-col gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-amber mb-1">
            Explore
          </h3>
          <Link href="/" className="text-xs text-stories-cream/80 hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/menu" className="text-xs text-stories-cream/80 hover:text-white transition-colors">
            Full Menu &amp; Pre-Order
          </Link>
          <Link href="/our-story" className="text-xs text-stories-cream/80 hover:text-white transition-colors">
            Our Story &amp; Spaces
          </Link>
          <Link href="/combos" className="text-xs text-stories-cream/80 hover:text-white transition-colors">
            Combos
          </Link>
          <Link href="/visit" className="text-xs text-stories-cream/80 hover:text-white transition-colors">
            Visit &amp; Contact
          </Link>
        </div>

        {/* Menu Categories */}
        <div className="md:col-span-2 flex flex-col gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-stories-amber mb-1">
            Categories
          </h3>
          <Link
            href="/menu?category=hot-coffee"
            className="text-xs text-stories-cream/80 hover:text-white transition-colors"
          >
            Hot &amp; Manual Brews
          </Link>
          <Link
            href="/menu?category=matcha-ube"
            className="text-xs text-stories-cream/80 hover:text-white transition-colors"
          >
            Matcha &amp; Ube Bar
          </Link>
          <Link
            href="/menu?category=around-the-clock"
            className="text-xs text-stories-cream/80 hover:text-white transition-colors"
          >
            Starters, Toast &amp; Wraps
          </Link>
          <Link
            href="/menu?category=after-101-pm"
            className="text-xs text-stories-cream/80 hover:text-white transition-colors"
          >
            Pizza, Pasta &amp; Bowls
          </Link>
          <Link
            href="/menu?jain=true"
            className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            Jain-Friendly (J)
          </Link>
        </div>

        {/* Cafe Hours & Quick Counter Actions */}
        <div className="md:col-span-4 flex flex-col gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-stories-amber">
            <Clock className="w-4 h-4" />
            Hours &amp; Direct Connect
          </div>
          <p className="text-xs text-stories-cream/80 leading-relaxed">
            {CAFE_INFO.hoursSummary} • Kitchen serves Sourdough all day &amp; Neapolitan Mains after 1:01 PM.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={`https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
                "Hi Stories Cafe! I have a quick inquiry."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="w-3.5 h-3.5 text-stories-amber"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              {CAFE_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stories-cream/60">
        <p>
          © {new Date().getFullYear()} Stories Cafe, Piplod, Surat. Pre-order online • Pay at Counter.
        </p>
        <p className="font-mono">
          Rated {CAFE_INFO.rating} ★ ({CAFE_INFO.reviewCount} reviews) • {CAFE_INFO.costForTwo}
        </p>
      </div>
    </footer>
  );
}
