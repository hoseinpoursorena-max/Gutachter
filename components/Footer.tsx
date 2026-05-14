import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-black text-ink">Gutachter Wachstum</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-graphite">
            Sichtbarkeit, Vertrauen und bessere Anfrage-Chancen fuer Sachverstaendige mit lokalem Anspruch.
          </p>
          <p className="mt-4 text-xs leading-5 text-graphite">
            Wir garantieren keine Google Rankingpositionen und verkaufen keine Fake-Bewertungen. Werbebudgets sind separat.
          </p>
        </div>
        <div>
          <p className="font-bold text-ink">Plattform</p>
          <div className="mt-3 grid gap-2 text-sm text-graphite">
            <Link href="/pakete">Pakete</Link>
            <Link href="/portal">Portal</Link>
            <Link href="/dashboard">Dashboard</Link>
          </div>
        </div>
        <div>
          <p className="font-bold text-ink">Vertikalen</p>
          <div className="mt-3 grid gap-2 text-sm text-graphite">
            <Link href="/kfz-gutachter">KFZ-Gutachter</Link>
            <Link href="/immobiliengutachter">Immobiliengutachter</Link>
            <Link href="/baugutachter">Baugutachter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
