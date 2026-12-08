"use client";

import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/MotionPrimitives";
import { CAFE_INFO } from "@/data/cafe";
import { buildTableInquiryWhatsAppUrl } from "@/lib/whatsapp";

export function VisitClient() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("2–4 Guests");
  const [date, setDate] = useState("Today");
  const [time, setTime] = useState("7:30 PM");
  const [space, setSpace] = useState("Moon Wall Lounge");
  const [notes, setNotes] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState("");

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const url = buildTableInquiryWhatsAppUrl({
      name,
      phone,
      guests,
      date,
      time,
      space,
      notes,
    });
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <Reveal className="mb-10">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-stories-red block mb-1.5">
          Piplod, Surat
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-stories-ink">
          Visit Stories Cafe
        </h1>
        <p className="text-sm text-stories-muted mt-2 max-w-2xl">
          Located right behind Iscon Mall and beside Surat City Gymkhana. Drop in for a quiet manual brew, or send a quick table inquiry via WhatsApp.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Map + Address + Timings */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Embedded Map */}
          <div className="rounded-3xl overflow-hidden border border-stories-clay shadow-card bg-white p-2">
            <iframe
              title="Stories Cafe Piplod Surat Map"
              src={`https://maps.google.com/maps?q=${CAFE_INFO.coordinates.lat},${CAFE_INFO.coordinates.lng}&z=17&output=embed`}
              className="w-full h-80 sm:h-96 rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-stories-clay p-5 shadow-card flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-stories-red font-extrabold text-xs uppercase tracking-wider mb-2">
                  <MapPin className="w-4 h-4" />
                  Location &amp; Landmark
                </div>
                <p className="text-xs sm:text-sm font-semibold text-stories-ink leading-relaxed">
                  {CAFE_INFO.address}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={CAFE_INFO.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-stories-ink text-white text-xs font-bold hover:bg-stories-red transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-stories-clay bg-stories-cream text-stories-ink text-xs font-bold hover:bg-stories-sand transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? "Copied!" : "Copy Address"}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stories-clay p-5 shadow-card flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-stories-red font-extrabold text-xs uppercase tracking-wider mb-2">
                  <Clock className="w-4 h-4" />
                  Kitchen &amp; Cafe Schedule
                </div>
                <ul className="flex flex-col gap-2 text-xs">
                  {CAFE_INFO.hoursDetail.map((row) => (
                    <li key={row.label} className="border-b border-stories-clay/50 pb-1.5 last:border-0">
                      <span className="font-bold text-stories-ink block">{row.label}</span>
                      <span className="text-stories-muted">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`tel:${CAFE_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-stories-red/10 text-stories-red text-xs font-extrabold hover:bg-stories-red hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call {CAFE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Right: Table / Group Hangout WhatsApp Inquiry */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-stories-clay p-6 shadow-card">
          <div className="flex items-center gap-2 text-stories-red text-xs font-extrabold uppercase tracking-wider mb-1">
            <Users className="w-4 h-4" />
            Table &amp; Group Hangout
          </div>
          <h2 className="font-display text-2xl font-extrabold uppercase text-stories-ink">
            Reserve Your Spot
          </h2>
          <p className="text-xs text-stories-muted mt-1 mb-5">
            Planning a cozy Moon Lounge evening, study session, or small meetup? Send your seating request straight to our counter WhatsApp.
          </p>

          <form onSubmit={handleInquiry} className="flex flex-col gap-3.5">
            <div>
              <label htmlFor="res-name" className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1">
                Your Name *
              </label>
              <input
                id="res-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Joshi"
                className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3.5 py-2.5 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
              />
            </div>

            <div>
              <label htmlFor="res-phone" className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1">
                Phone / WhatsApp *
              </label>
              <input
                id="res-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3.5 py-2.5 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="res-guests" className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1">
                  Party Size
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3 py-2.5 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                >
                  <option>1–2 Guests</option>
                  <option>2–4 Guests</option>
                  <option>5–8 Guests</option>
                  <option>8+ Group Meetup</option>
                </select>
              </div>
              <div>
                <label htmlFor="res-space" className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1">
                  Preferred Space
                </label>
                <select
                  id="res-space"
                  value={space}
                  onChange={(e) => setSpace(e.target.value)}
                  className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3 py-2.5 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                >
                  <option>Moon Wall Lounge</option>
                  <option>Storyteller Mural Wall</option>
                  <option>Glass Patio</option>
                  <option>Any Available</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="res-date" className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1">
                  Date
                </label>
                <input
                  id="res-date"
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="Today / Tomorrow / Date"
                  className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3.5 py-2.5 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                />
              </div>
              <div>
                <label htmlFor="res-time" className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1">
                  Time
                </label>
                <input
                  id="res-time"
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="e.g. 7:30 PM"
                  className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3.5 py-2.5 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-notes" className="text-[11px] font-bold uppercase tracking-wider text-stories-muted block mb-1">
                Notes (Optional)
              </label>
              <textarea
                id="res-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Birthday coffee, quiet corner for work, Jain pre-prep..."
                className="w-full rounded-xl border border-stories-clay bg-stories-cream px-3.5 py-2 text-xs text-stories-ink focus:outline-none focus:border-stories-red"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Request Table on WhatsApp
            </button>

            {submittedUrl && (
              <div className="flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-stories-jain shrink-0 mt-0.5" />
                <div>
                  WhatsApp inquiry prepared! If it didn&apos;t open automatically,{" "}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline"
                  >
                    click here to open WhatsApp
                  </a>
                  .
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
