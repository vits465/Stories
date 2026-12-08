import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-4">
      <span className="text-xs font-mono font-bold uppercase tracking-widest text-stories-red">
        404 • Chapter Missing
      </span>
      <h1 className="font-display text-4xl font-extrabold uppercase text-stories-ink">
        Page Not Found
      </h1>
      <p className="text-sm text-stories-muted">
        Looks like this page stepped out for coffee. Head back to Stories Cafe in Piplod to browse our menu and pre-order.
      </p>
      <div className="flex gap-3 pt-2">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-full bg-stories-red text-white text-xs font-bold uppercase tracking-wider hover:bg-stories-red-dark transition-colors"
        >
          Back Home
        </Link>
        <Link
          href="/menu"
          className="px-6 py-2.5 rounded-full border border-stories-clay bg-white text-stories-ink text-xs font-bold uppercase tracking-wider hover:bg-stories-sand transition-colors"
        >
          Open Menu
        </Link>
      </div>
    </div>
  );
}
