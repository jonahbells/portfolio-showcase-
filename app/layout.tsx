import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { themeInitializationScript } from "@/lib/theme";
import SoundEffects from "@/components/SoundEffects";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jonah del Rosario | Fullstack Developer",
  description:
    "Web interfaces, APIs, and databases by Jonah del Rosario. Selected fullstack projects and contact details.",
  openGraph: {
    title: "Jonah del Rosario | Fullstack Developer",
    description: "Web interfaces, APIs, and databases. Browse Jonah’s selected projects.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary", title: "Jonah del Rosario | Fullstack Developer" },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-type="service" data-motion="" data-buttons="pill" data-radius="soft" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
        <link rel="preload" href="/fonts/outfit.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)" }} />
      </head>
      <body>
        {children}
        <SoundEffects />
        <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
