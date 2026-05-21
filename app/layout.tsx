import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dimby R. — Développeur Full-Stack",
  description:
    "Développeur Full-Stack spécialisé React, Node.js et intégration IA. Disponible pour projets freelance.",
  keywords: ["développeur", "freelance", "React", "Node.js", "Madagascar"],
  openGraph: {
    title: "Dimby R. — Développeur Full-Stack",
    description: "Développeur Full-Stack disponible pour projets freelance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} bg-dark text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
