import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "La Grâce Parle | Fondation, Cotonou, Bénin",
  description:
    "Fondation La Grâce Parle — éduquer, secourir, promouvoir les droits de l'homme et l'amour du Christ au Bénin et en Afrique de l'Ouest.",
  openGraph: {
    title: "La Grâce Parle | Fondation, Cotonou, Bénin",
    description:
      "Fondation La Grâce Parle — éduquer, secourir, promouvoir les droits de l'homme et l'amour du Christ au Bénin et en Afrique de l'Ouest.",
    type: "website",
    locale: "fr_FR",
    siteName: "La Grâce Parle",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${montserrat.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}