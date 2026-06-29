import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import FloatingChat from "@/components/FloatingChat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ShopDemo - Votre Boutique en Ligne",
  description: "Découvrez nos produits exclusifs. Qualité premium, prix exceptionnels. Livraison rapide et paiement sécurisé.",
  keywords: "e-commerce, boutique en ligne, shopping, produits, qualité",
  openGraph: {
    title: "ShopDemo - Votre Boutique en Ligne",
    description: "Découvrez nos produits exclusifs. Qualité premium, prix exceptionnels.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ErrorBoundary>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingChat />
        </ErrorBoundary>
      </body>
    </html>
  );
}
