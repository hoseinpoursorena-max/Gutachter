import { Car, Building2, Hammer, Search, ShieldCheck, Star, TrendingUp } from "lucide-react";

export type PackageTier = {
  name: string;
  setup: string;
  monthly: string;
  term: string;
  description: string;
  featured?: boolean;
  includes: {
    title: string;
    text?: string;
  }[];
};

export type ProfileCategory = "KFZ-Gutachter" | "Immobiliengutachter" | "Baugutachter";

export type GutachterProfile = {
  slug: string;
  name: string;
  category: ProfileCategory;
  city: string;
  rating: number;
  reviews: number;
  description: string;
  services: string[];
  about: string;
  trust: string[];
  phone: string;
  website: string;
  address: string;
  highlights: string[];
};

export const packages: PackageTier[] = [
  {
    name: "Launch",
    setup: "990 EUR",
    monthly: "290 EUR",
    term: "3 Monate Mindestlaufzeit",
    description: "Fuer Gutachter, die endlich einen professionellen digitalen Einstieg wollen und nicht laenger mit einem schwachen Online-Auftritt starten moechten.",
    includes: [
      { title: "Premium-Profil mit Vertrauensstruktur", text: "Ihr Buero wird professionell und klar im Portal dargestellt." },
      { title: "Profiltext, der Ihre Staerke erklaert", text: "Fachliche Kompetenz wird verstaendlich und ueberzeugend formuliert." },
      { title: "Sichtbarkeitscheck", text: "Wir zeigen, wo Sie heute online schwaecher wirken als Wettbewerber." },
      { title: "Basis-Wettbewerbsblick", text: "Sie sehen, welche lokalen Anbieter digital staerker auftreten." },
      { title: "Bewertungen im Blick", text: "Ihre wichtigsten Bewertungs- und Vertrauenssignale werden beobachtet." },
      { title: "Vorlage fuer echte Bewertungsanfragen", text: "Saubere Texte, um echte Kunden um Feedback zu bitten." },
      { title: "Monatlicher Basisreport", text: "Sie sehen, was verbessert wurde und was als Naechstes wichtig ist." },
    ],
  },
  {
    name: "Growth",
    setup: "1.500 EUR",
    monthly: "490 EUR",
    term: "3 Monate Mindestlaufzeit",
    description: "Fuer aktive Gutachterbueros, die nicht nur sichtbar sein wollen, sondern systematisch mehr Vertrauen und Anfrage-Chancen aufbauen moechten.",
    featured: true,
    includes: [
      { title: "Alles aus Launch" },
      { title: "Google Business Profil Hebel", text: "Wir zeigen, wie Ihr Google-Auftritt vollstaendiger, klarer und vertrauensstaerker wird." },
      { title: "Erweiterter Wettbewerbsvergleich", text: "Sie erkennen, warum andere Bueros online staerker wirken und welche Luecken Sie schliessen koennen." },
      { title: "Staerkere Profil- und Angebotsstruktur", text: "Ihr Profil wird nicht nur sichtbar, sondern ueberzeugender aufgebaut." },
      { title: "Bewertungsprozess fuer echte Kunden", text: "Wir helfen, echte Bewertungen systematischer anzufragen und sinnvoll zu nutzen." },
      { title: "Monatlicher Sichtbarkeits- und Reputationsreport", text: "Sie bekommen klare Signale, Aufgaben und Prioritaeten." },
      { title: "Google Ads Setup optional", text: "Falls gewuenscht, bereiten wir bezahlte Sichtbarkeit vor. Werbebudget bleibt separat." },
    ],
  },
  {
    name: "Local Authority",
    setup: "2.500 EUR",
    monthly: "990 EUR",
    term: "6 Monate Mindestlaufzeit",
    description: "Fuer Gutachter, die in ihrer Region nicht nur gefunden, sondern als besonders vertrauensstarke Adresse wahrgenommen werden wollen.",
    includes: [
      { title: "Alles aus Growth" },
      { title: "Priorisierte Portal-Platzierung", text: "Ihr Buero wird im Portal sichtbarer und staerker positioniert." },
      { title: "Lokale SEO-Empfehlungen", text: "Sie erhalten konkrete Inhalte und Themen, mit denen Ihr Standort besser aufgebaut werden kann." },
      { title: "Staerkere Landing- und Profilseitenstruktur", text: "Ihr Auftritt wird wie eine kleine Verkaufsseite aufgebaut, nicht wie ein einfacher Eintrag." },
      { title: "Erweitertes Reputation Monitoring", text: "Bewertungen, Wettbewerber und Vertrauenssignale werden tiefer beobachtet." },
      { title: "Monatlicher Strategie-Call", text: "Wir besprechen, welche Massnahmen den groessten Hebel fuer Sichtbarkeit und Anfrage-Chancen haben." },
      { title: "Google Ads Management Option", text: "Kampagnen koennen vorbereitet und betreut werden. Werbebudget bleibt separat." },
      { title: "Tieferes Wettbewerber-Tracking", text: "Sie sehen laufend, wo lokale Wettbewerber staerker auftreten." },
    ],
  },
];

export const profiles: GutachterProfile[] = [
  {
    slug: "rhein-ruhr-kfz-gutachten-essen",
    name: "Rhein-Ruhr KFZ Gutachten",
    category: "KFZ-Gutachter",
    city: "Essen",
    rating: 4.9,
    reviews: 128,
    description: "Unabhaengige KFZ-Schadengutachten, Wertgutachten und schnelle Vor-Ort-Termine im Ruhrgebiet.",
    services: ["Unfallschaden Gutachten", "Wertgutachten", "Oldtimer Bewertung", "Restwert Einschaetzung"],
    about:
      "Das Buero ist auf nachvollziehbare Schadendokumentation, schnelle Kommunikation und klare Gutachten fuer Privatkunden, Kanzleien und Flottenbetreiber spezialisiert.",
    trust: ["DEKRA-erfahrener Sachverstand", "24h Rueckmeldung", "Digitale Gutachtenmappe"],
    phone: "+49 201 123456",
    website: "https://example.com",
    address: "Huyssenallee 12, 45128 Essen",
    highlights: ["Sehr schnelle Terminvergabe", "Klare Erklaerung des Ablaufs", "Professionelle Fotodokumentation"],
  },
  {
    slug: "autoexpert-nrw-duesseldorf",
    name: "AutoExpert NRW",
    category: "KFZ-Gutachter",
    city: "Düsseldorf",
    rating: 4.8,
    reviews: 96,
    description: "KFZ-Gutachterbuero fuer Haftpflichtschaeden, Fahrzeugbewertung und technische Beratung.",
    services: ["Haftpflichtschaden", "Kaskoschaden", "Fahrzeugbewertung", "Technische Beratung"],
    about:
      "AutoExpert NRW verbindet technische Genauigkeit mit verstaendlicher Beratung und betreut Mandanten im Raum Duesseldorf, Neuss und Meerbusch.",
    trust: ["TUEV-nahe Fachpraxis", "Regionale Verfuegbarkeit", "Transparente Kommunikation"],
    phone: "+49 211 456789",
    website: "https://example.com",
    address: "Grafenberger Allee 88, 40237 Duesseldorf",
    highlights: ["Freundliche Betreuung", "Saubere Unterlagen", "Gut erreichbar"],
  },
  {
    slug: "wertblick-immobiliengutachten-koeln",
    name: "Wertblick Immobiliengutachten",
    category: "Immobiliengutachter",
    city: "Köln",
    rating: 4.9,
    reviews: 74,
    description: "Verkehrswertgutachten und Marktwerteinschaetzungen fuer Verkauf, Erbschaft und Finanzierung.",
    services: ["Verkehrswertgutachten", "Kurzgutachten", "Erbschaft", "Scheidung", "Finanzierung"],
    about:
      "Wertblick erstellt belastbare Immobilienbewertungen mit lokaler Markteinschaetzung und klarer Aufbereitung fuer Eigentuemer, Familien und Berater.",
    trust: ["Marktkenntnis Rheinland", "Nachvollziehbare Bewertung", "Diskrete Beratung"],
    phone: "+49 221 234567",
    website: "https://example.com",
    address: "Aachener Strasse 310, 50933 Koeln",
    highlights: ["Sehr strukturierte Bewertung", "Hilfreich bei Erbthemen", "Verstaendliche Erlaeuterung"],
  },
  {
    slug: "immowert-west-dortmund",
    name: "ImmoWert West",
    category: "Immobiliengutachter",
    city: "Dortmund",
    rating: 4.7,
    reviews: 61,
    description: "Immobilienbewertung fuer Wohnhaeuser, Eigentumswohnungen und Renditeobjekte in NRW.",
    services: ["Hausbewertung", "Wohnungsbewertung", "Renditeobjekte", "Kaufberatung"],
    about:
      "Das Team unterstuetzt Eigentuemer und Kaeufer mit fundierten Marktwerten, Objektbegehungen und plausiblen Bewertungsergebnissen.",
    trust: ["Lokale Vergleichsdaten", "Objektive Einordnung", "Schnelle Berichtserstellung"],
    phone: "+49 231 789123",
    website: "https://example.com",
    address: "Hohe Strasse 44, 44139 Dortmund",
    highlights: ["Praezise Marktanalyse", "Sehr guter Bericht", "Verlaessliche Terminabstimmung"],
  },
  {
    slug: "bauschaden-centrum-duisburg",
    name: "Bauschaden Centrum",
    category: "Baugutachter",
    city: "Duisburg",
    rating: 4.8,
    reviews: 83,
    description: "Baugutachten fuer Baumangel, Feuchtigkeit, Schimmel und Sanierungsentscheidungen.",
    services: ["Bauschaeden", "Baumaengel", "Feuchtigkeit", "Schimmel", "Sanierung"],
    about:
      "Das Centrum analysiert Bauschaeden systematisch und liefert klare Empfehlungen fuer Eigentuemer, Verwaltungen und Bauherren.",
    trust: ["Messtechnik vor Ort", "Fotodokumentation", "Praxisnahe Sanierungshinweise"],
    phone: "+49 203 987654",
    website: "https://example.com",
    address: "Koenigstrasse 35, 47051 Duisburg",
    highlights: ["Gruendliche Ursachenanalyse", "Sehr verstaendlicher Bericht", "Souveraene Beratung"],
  },
  {
    slug: "bauklar-sachverstaendige-bochum",
    name: "BauKlar Sachverstaendige",
    category: "Baugutachter",
    city: "Bochum",
    rating: 4.9,
    reviews: 57,
    description: "Bausachverstand fuer Bauabnahme, Mangelbewertung und technische Objektpruefung.",
    services: ["Bauabnahme", "Mangelbewertung", "Objektpruefung", "Kaufbegleitung"],
    about:
      "BauKlar begleitet private Bauherren und Eigentuemer mit ruhiger, sachlicher Pruefung und klar priorisierten Handlungsempfehlungen.",
    trust: ["Checklistenbasierte Pruefung", "Regionale Einsatzplanung", "Klare Priorisierung"],
    phone: "+49 234 567890",
    website: "https://example.com",
    address: "Viktoriastrasse 22, 44787 Bochum",
    highlights: ["Sehr aufmerksam bei Details", "Klare Maengelliste", "Kompetent bei Abnahmen"],
  },
];

export const pillars = [
  {
    title: "Sichtbarkeit",
    text: "Wir machen sichtbar, wo Ihr Buero online schwaecher wirkt als relevante Wettbewerber.",
    icon: Search,
  },
  {
    title: "Vertrauen",
    text: "Bewertungen, Profilstruktur und klare Nachweise staerken den ersten digitalen Eindruck.",
    icon: ShieldCheck,
  },
  {
    title: "Anfrage-Chancen",
    text: "Aus einem besseren Auftritt werden klarere Kontaktwege und mehr Chancen auf qualifizierte Anfragen.",
    icon: TrendingUp,
  },
];

export const targetGroups = [
  { title: "KFZ-Gutachter", text: "Unfallschaeden, Wertgutachten und lokale Nachfrage in NRW.", icon: Car },
  { title: "Immobiliengutachter", text: "Bewertungen fuer Verkauf, Erbschaft, Scheidung und Finanzierung.", icon: Building2 },
  { title: "Baugutachter", text: "Bauschaeden, Baumangel, Feuchtigkeit, Schimmel und Bauabnahmen.", icon: Hammer },
];

export const faqs = [
  {
    question: "Garantieren Sie Google Rankings?",
    answer:
      "Nein. Wir verbessern Profilqualitaet, Sichtbarkeitssignale und Prozesse, aber eine bestimmte Google Position kann serioes nicht garantiert werden.",
  },
  {
    question: "Erstellen Sie Bewertungen fuer uns?",
    answer:
      "Nein. Wir verkaufen und erzeugen keine Fake-Bewertungen. Wir helfen beim sauberen Prozess, echte Kunden um echte Bewertungen zu bitten.",
  },
  {
    question: "Ist Google Ads Budget enthalten?",
    answer:
      "Nein. Einrichtung oder Management kann Teil des Pakets sein, das Werbebudget bleibt immer separat und wird transparent geplant.",
  },
  {
    question: "Wie schnell sieht man Ergebnisse?",
    answer:
      "Erste Verbesserungen im Auftritt sind kurzfristig sichtbar. Anfrageentwicklung haengt von Standort, Wettbewerb, Angebot und Reaktionsgeschwindigkeit ab.",
  },
];

export const packageFaqs = [
  {
    question: "Was bringt ein Sichtbarkeitspaket fuer Gutachter?",
    answer:
      "Es zeigt, wo ein Gutachterbuero online schwaecher wirkt als Wettbewerber und verbessert Profil, Bewertungen, Reputation und Anfragewege.",
  },
  {
    question: "Ist das nur ein Portal-Eintrag?",
    answer:
      "Nein. Das Portalprofil ist nur ein Baustein. Entscheidend ist die Kombination aus Profilstruktur, Bewertungsprozess, Reputationsueberwachung, Wettbewerbsblick und laufender Optimierung.",
  },
  {
    question: "Werden Google-Rankings garantiert?",
    answer:
      "Nein. Wir garantieren keine Rankingpositionen. Wir arbeiten an klaren Hebeln, die Sichtbarkeit, Vertrauen und Anfrage-Chancen verbessern koennen.",
  },
  {
    question: "Erstellen Sie Bewertungen?",
    answer:
      "Nein. Wir verkaufen und erstellen keine Fake-Bewertungen. Wir unterstuetzen einen sauberen Prozess, um echte Kunden um Feedback zu bitten.",
  },
  {
    question: "Ist Werbebudget enthalten?",
    answer:
      "Nein. Werbebudget ist separat. Je nach Paket kann Google Ads Setup oder Management vorbereitet werden.",
  },
];

export const dashboardMetrics = {
  cards: [
    { label: "Profilstatus", value: "92%", detail: "Premium Profil aktiv", trend: "+8%" },
    { label: "Sichtbarkeitsscore", value: "74/100", detail: "Lokale Auffindbarkeit", trend: "+12" },
    { label: "Bewertungen ueberwacht", value: "128", detail: "Google & Portal", trend: "+6" },
    { label: "Neue Anfragen", value: "18", detail: "dieser Monat", trend: "+22%" },
  ],
  inquiries: [
    { name: "Herr K.", topic: "Haftpflichtschaden", city: "Essen", status: "Neu" },
    { name: "Frau M.", topic: "Wertgutachten", city: "Duisburg", status: "In Kontakt" },
    { name: "Autohaus R.", topic: "Flottenschaden", city: "Bochum", status: "Angebot" },
  ],
};

export const cityOptions = ["Essen", "Düsseldorf", "Duisburg", "Köln", "Dortmund", "Bochum"];
export const categoryOptions: ProfileCategory[] = ["KFZ-Gutachter", "Immobiliengutachter", "Baugutachter"];
