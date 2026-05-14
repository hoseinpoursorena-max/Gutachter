import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gutachter Wachstum | Sichtbarkeit. Vertrauen. Mehr Anfragen.",
  description:
    "Premium Plattform fuer Gutachter, die online sichtbarer werden, Vertrauen aufbauen und mehr qualifizierte Anfragen gewinnen wollen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
