import { PortalDirectory } from "@/components/PortalDirectory";
import { SectionTitle } from "@/components/SectionTitle";

export default function PortalPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <SectionTitle
        eyebrow="Gutachter Portal"
        title="Kuratierte Expertenprofile fuer lokale Sichtbarkeit"
        text="Dieses Portal zeigt, wie Premium-Profile fuer Gutachter spaeter als Vertrauens- und Sichtbarkeitsflaeche wirken. Jedes Profil soll Kompetenz, Bewertungen, Leistungen und regionale Relevanz sauber verbinden."
      />
      <div className="mt-10">
        <PortalDirectory />
      </div>
    </section>
  );
}
