import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { ProfileCard } from "@/components/ProfileCard";
import { SectionTitle } from "@/components/SectionTitle";
import { profiles, type GutachterProfile, type ProfileCategory } from "@/data/mockData";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

const categoryContent: Record<
  ProfileCategory,
  {
    positioning: string;
    why: string;
    categoryTrust: string;
    services: { title: string; text: string }[];
    reviewHighlights: string[];
  }
> = {
  "KFZ-Gutachter": {
    positioning: "Unabhaengige KFZ-Gutachten mit klarer Kommunikation und strukturierten Unterlagen.",
    why: "Dieses Buero positioniert sich fuer schnelle, verstaendliche und unabhaengige KFZ-Gutachten in der Region.",
    categoryTrust: "Unfall- und Haftpflichtschaeden",
    services: [
      { title: "Haftpflichtschaden", text: "Einordnung und Dokumentation nach einem unverschuldeten Unfall." },
      { title: "Kaskoschaden", text: "Technische Einschaetzung fuer Versicherung und Schadenabwicklung." },
      { title: "Unfallgutachten", text: "Strukturierte Schadenaufnahme mit nachvollziehbaren Unterlagen." },
      { title: "Fahrzeugbewertung", text: "Bewertung von Zustand, Marktwert und technischen Besonderheiten." },
      { title: "Wertgutachten", text: "Dokumentierte Werteinschaetzung fuer Verkauf, Versicherung oder Nachweis." },
      { title: "Beweissicherung", text: "Sicherung relevanter Fakten, Fotos und technischer Hinweise." },
      { title: "Technische Beratung", text: "Verstaendliche Orientierung zu Schaden, Reparatur und naechsten Schritten." },
    ],
    reviewHighlights: ["Schnelle Rueckmeldung", "Klare Erklaerung", "Saubere Unterlagen", "Gut erreichbar", "Professionelle Abwicklung"],
  },
  Immobiliengutachter: {
    positioning: "Nachvollziehbare Immobilienbewertung fuer Eigentuemer, Kaeufer und Familien.",
    why: "Dieses Buero unterstuetzt Eigentuemer, Kaeufer und Familien bei nachvollziehbaren Immobilienbewertungen.",
    categoryTrust: "Verkehrswert und Immobilienbewertung",
    services: [
      { title: "Verkehrswertgutachten", text: "Belastbare Bewertung fuer rechtliche, familiaere oder finanzielle Entscheidungen." },
      { title: "Immobilienbewertung", text: "Einordnung von Objekt, Lage, Zustand und Marktumfeld." },
      { title: "Kauf / Verkauf", text: "Orientierung fuer Eigentuemer und Interessenten vor wichtigen Entscheidungen." },
      { title: "Erbschaft", text: "Nachvollziehbare Werte fuer Nachlass, Abstimmung und Dokumentation." },
      { title: "Scheidung", text: "Strukturierte Bewertung fuer faire und belastbare Klaerung." },
      { title: "Finanzierung", text: "Wertorientierung als Grundlage fuer Gespraeche mit Finanzierungspartnern." },
      { title: "Marktwerteinschaetzung", text: "Kompakte Bewertung fuer erste Entscheidungen und Plausibilitaet." },
    ],
    reviewHighlights: ["Nachvollziehbare Bewertung", "Diskrete Beratung", "Klare Unterlagen", "Ruhige Erklaerung", "Gute Marktkenntnis"],
  },
  Baugutachter: {
    positioning: "Bausachverstand fuer Schaeden, Maengel, Feuchtigkeit und Bauabnahme.",
    why: "Dieses Buero hilft Bauherren und Eigentuemern, Schaeden, Maengel und Risiken klarer einzuordnen.",
    categoryTrust: "Bauschaeden und Bauabnahme",
    services: [
      { title: "Bauschaeden", text: "Einordnung von Ursachen, Umfang und naechsten Pruefschritten." },
      { title: "Baumaengel", text: "Strukturierte Aufnahme und Dokumentation sichtbarer Maengel." },
      { title: "Feuchtigkeit", text: "Technische Orientierung bei Feuchteschaeden und moeglichen Ursachen." },
      { title: "Schimmel", text: "Sachliche Einschaetzung von Risiko, Ursache und Sanierungsbedarf." },
      { title: "Bauabnahme", text: "Unterstuetzung bei Abnahme, Protokoll und Priorisierung." },
      { title: "Sanierung", text: "Hinweise fuer sinnvolle naechste Schritte und technische Klaerung." },
      { title: "Dokumentation", text: "Fotodokumentation und klare Unterlagen fuer weitere Abstimmung." },
    ],
    reviewHighlights: ["Gruendliche Pruefung", "Klare Maengelliste", "Verstaendlicher Bericht", "Souveraene Beratung", "Saubere Dokumentation"],
  },
};

const cityAreas: Record<string, string[]> = {
  Essen: ["Essen", "Muelheim", "Oberhausen", "Bottrop", "Gelsenkirchen", "Ruhrgebiet"],
  "Düsseldorf": ["Duesseldorf", "Neuss", "Ratingen", "Meerbusch", "Hilden", "Umgebung"],
  "Köln": ["Koeln", "Bonn", "Leverkusen", "Huerth", "Bergisch Gladbach", "Umgebung"],
  Dortmund: ["Dortmund", "Bochum", "Unna", "Luenen", "Herdecke", "Ruhrgebiet"],
  Duisburg: ["Duisburg", "Moers", "Oberhausen", "Krefeld", "Muelheim", "Niederrhein"],
  Bochum: ["Bochum", "Herne", "Witten", "Hattingen", "Dortmund", "Ruhrgebiet"],
};

const process = [
  { title: "Anfrage senden", text: "Der Interessent erkennt sofort den naechsten Kontaktweg." },
  { title: "Rueckmeldung erhalten", text: "Telefon, Website und Standort sind direkt sichtbar." },
  { title: "Termin oder Unterlagen klaeren", text: "Der Ablauf wirkt geordnet und reduziert Unsicherheit." },
  { title: "Gutachten / Bewertung erhalten", text: "Leistung, Unterlagen und naechste Schritte sind klar kommuniziert." },
];

function ContactCard({ profile }: { profile: GutachterProfile }) {
  return (
    <aside id="kontakt" className="rounded-xl border border-line bg-white p-6 shadow-soft md:sticky md:top-28 md:self-start">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-trust">Kontakt</p>
      <h2 className="mt-2 text-2xl font-black text-ink">Direkt anfragen</h2>
      <p className="mt-3 flex items-start gap-3 text-sm leading-6 text-graphite">
        <Phone className="mt-1 h-4 w-4 text-trust" />
        {profile.phone}
      </p>
      <p className="mt-3 flex items-start gap-3 text-sm leading-6 text-graphite">
        <MapPin className="mt-1 h-4 w-4 text-trust" />
        {profile.address}
      </p>
      <a
        href={profile.website}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-3 text-sm font-black text-ink transition hover:bg-mist"
      >
        Website oeffnen
        <ExternalLink className="h-4 w-4" />
      </a>
      <CTAButton href="/sichtbarkeitscheck" className="mt-3 w-full">Anfrage senden</CTAButton>
      <p className="mt-4 rounded-lg bg-mist p-3 text-xs font-semibold leading-5 text-graphite">
        Antwortzeiten und Verfuegbarkeit koennen je nach Buero variieren.
      </p>
    </aside>
  );
}

export function generateStaticParams() {
  return profiles.map((profile) => ({ slug: profile.slug }));
}

export default async function ProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = profiles.find((item) => item.slug === slug);
  if (!profile) notFound();

  const content = categoryContent[profile.category];
  const areas = cityAreas[profile.city] ?? [profile.city, "Umgebung"];
  const similar = profiles.filter((item) => item.slug !== profile.slug && item.category === profile.category).slice(0, 2);
  const trustBadges = ["Regionale Verfuegbarkeit", "Klare Kommunikation", "Strukturierte Unterlagen", "Bewertungsprofil sichtbar", content.categoryTrust];
  const highlights = Array.from(new Set([...profile.highlights, ...content.reviewHighlights])).slice(0, 5);

  return (
    <>
      <section className="premium-grid bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_380px] md:py-24 lg:px-8">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-signal/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-signal">Demo-Profil</span>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-trust">{profile.category}</span>
            </div>
            <h1 className="mt-5 text-4xl font-black leading-tight text-ink md:text-6xl">{profile.name}</h1>
            <p className="mt-5 max-w-3xl text-xl font-semibold leading-8 text-graphite">{content.positioning}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold text-graphite">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 shadow-sm"><MapPin className="h-4 w-4 text-trust" />{profile.city}</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 shadow-sm"><Star className="h-4 w-4 fill-signal text-signal" />{profile.rating} aus {profile.reviews} Bewertungen</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 shadow-sm"><ShieldCheck className="h-4 w-4 text-trust" />Premium-Profil Beispiel</span>
            </div>
            <p className="mt-6 max-w-3xl text-base leading-8 text-graphite">{profile.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="#kontakt">Anfrage senden</CTAButton>
              <a href={profile.website} className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-black text-ink ring-1 ring-line transition hover:bg-mist">
                Website oeffnen
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-7 grid gap-3 text-sm font-bold text-graphite sm:grid-cols-2">
              <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-trust" />{profile.phone}</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-trust" />{profile.address}</span>
            </div>
          </div>
          <ContactCard profile={profile} />
        </div>
      </section>

      <section className="border-y border-line bg-mist">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-4 py-6 sm:px-6 lg:px-8">
          {trustBadges.map((item) => (
            <span key={item} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-bold text-ink shadow-sm">
              <CheckCircle2 className="h-4 w-4 text-trust" />
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="rounded-xl border border-line bg-white p-6 shadow-card">
          <SectionTitle eyebrow="Warum dieses Buero?" title={content.why} />
          <p className="mt-5 text-sm leading-7 text-graphite">{profile.about}</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-6 shadow-card">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-trust">ReputationCloud Vorschau</p>
          <h2 className="mt-3 text-2xl font-black text-ink">Reputation Snapshot</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-mist p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-graphite">Average rating</p>
              <p className="mt-2 text-3xl font-black text-ink">{profile.rating}</p>
            </div>
            <div className="rounded-lg bg-mist p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-graphite">Reviews</p>
              <p className="mt-2 text-3xl font-black text-ink">{profile.reviews}</p>
            </div>
            <div className="rounded-lg bg-mist p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-graphite">Neue Reviews</p>
              <p className="mt-2 text-3xl font-black text-ink">+4</p>
            </div>
            <div className="rounded-lg bg-mist p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-graphite">Response status</p>
              <p className="mt-2 text-lg font-black text-trust">aktiv beobachtet</p>
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-ink p-4 text-sm font-bold leading-6 text-white">
            Trust signals: Profilstruktur, Bewertungsprofil, Kontaktweg und regionale Relevanz sichtbar.
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Leistungen" title="Klar dargestellt, damit Interessenten schneller verstehen, ob das Buero passt" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {content.services.map((service) => (
              <div key={service.title} className="rounded-xl border border-line bg-mist p-5">
                <h3 className="font-black text-ink">{service.title}</h3>
                <p className="mt-2 text-sm font-semibold leading-6 text-graphite">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <SectionTitle eyebrow="Einsatzgebiet" title={`Regional sichtbar rund um ${profile.city}`} text="Ein Premium-Profil zeigt nicht nur die Leistung, sondern auch den lokalen Bezug. So erkennen Interessenten schneller, ob das Buero fuer ihre Region relevant ist." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <div key={area} className="rounded-xl border border-line bg-white p-5 shadow-card">
              <MapPin className="h-5 w-5 text-trust" />
              <p className="mt-3 font-black text-ink">{area}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <SectionTitle eyebrow="Ablauf" title="Ein klarer Anfrageweg reduziert Unsicherheit" />
            <div className="mt-8 grid gap-4">
              {process.map((item, index) => (
                <div key={item.title} className="flex gap-4 rounded-xl border border-line bg-mist p-5">
                  <span className="flex h-9 w-9 min-w-9 items-center justify-center rounded-md bg-trust text-sm font-black text-white">{index + 1}</span>
                  <div>
                    <h3 className="font-black text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm font-semibold leading-6 text-graphite">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-2xl font-black text-ink">Bewertungs-Highlights</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span key={item} className="rounded-full border border-line bg-mist px-3 py-2 text-sm font-bold text-graphite">"{item}"</span>
              ))}
            </div>
            <h2 className="mt-8 text-2xl font-black text-ink">Vertrauenssignale</h2>
            <div className="mt-5 grid gap-3">
              {profile.trust.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md bg-emerald-50 p-4 text-sm font-bold text-ink">
                  <ShieldCheck className="h-4 w-4 text-trust" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle title="Aehnliche Demo-Profile" eyebrow="Portal" text="Weitere Premium-Profil Beispiele aus derselben Kategorie." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {similar.map((item) => <ProfileCard key={item.slug} profile={item} />)}
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 text-white sm:px-6 lg:grid-cols-[1fr_0.75fr] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-signal">Premium-Profil fuer Gutachter</p>
            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">Moechten Sie Ihr Gutachterbuero aehnlich professionell darstellen?</h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/78">
              Ein Premium-Profil ist mehr als ein Eintrag. Es zeigt Leistungen, Vertrauenssignale, Bewertungen, Einsatzgebiet und klare Anfragewege - damit Interessenten schneller verstehen, warum sie Ihr Buero kontaktieren sollten.
            </p>
          </div>
          <div className="rounded-xl bg-white p-5 text-ink shadow-soft">
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-signal" />
              <p className="font-black">Premium-Profil Beispiel</p>
            </div>
            <div className="mt-5 grid gap-3">
              <CTAButton href="/sichtbarkeitscheck" className="w-full">Premium-Profil anfragen</CTAButton>
              <Link href="/sichtbarkeitscheck" className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-sm font-black text-ink transition hover:bg-mist">
                Kostenlosen Sichtbarkeitscheck starten
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="flex items-center gap-2 text-sm font-semibold text-graphite">
            <FileText className="h-4 w-4 text-trust" />
            Dieses Profil ist ein Demo-Profil und derzeit nicht fuer Suchmaschinen indexiert.
          </p>
          <Link href="/portal" className="inline-flex rounded-md border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink">Zurueck zum Portal</Link>
        </div>
      </section>
    </>
  );
}
