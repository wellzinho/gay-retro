import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Hepta_Slab,
  Manrope,
  Roboto_Slab,
} from "next/font/google";
import "./globals.css";

const heptaSlab = Hepta_Slab({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-hepta-slab",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-roboto-slab",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600", "900"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rio Gay Guide — O Rio como você nunca viu",
  description:
    "Festas underground, praias secretas e locais onde você pode ser você mesmo, com segurança e sem armadilhas turísticas.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${heptaSlab.variable} ${manrope.variable} ${robotoSlab.variable} ${fraunces.variable}`}
    >
      <body className="font-manrope">{children}</body>
    </html>
  );
}
