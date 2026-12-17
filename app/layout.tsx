import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { themeInitializationScript } from "@/lib/theme";
import { contactEmail, siteUrl, socialLinks } from "@/lib/portfolio";
import SoundEffects from "@/components/SoundEffects";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jonah del Rosario | Senior Fullstack & Mobile Engineer",
  description:
    "Production web dashboards, React Native (Expo) mobile apps, native Swift/Kotlin modules, and cloud APIs by Jonah del Rosario. Selected case studies and contact details.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jonah del Rosario | Senior Fullstack & Mobile Engineer",
    description:
      "Web dashboards, React Native (Expo) apps, and cloud backends shipped across Japan and the Philippines.",
    url: "/",
    siteName: "Jonah del Rosario",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jonah del Rosario | Senior Fullstack & Mobile Engineer",
    description:
      "Web dashboards, React Native (Expo) apps, and cloud backends shipped across Japan and the Philippines.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jonah del Rosario",
  jobTitle: "Senior Fullstack & Mobile Engineer",
  url: siteUrl,
  email: `mailto:${contactEmail}`,
  sameAs: socialLinks.map((link) => link.url),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pasig City",
    addressCountry: "PH",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "React Native",
    "Expo",
    "TypeScript",
    "Node.js",
    "Supabase",
    "Firebase",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "MuleSoft",
    "Swift",
    "Kotlin",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-motion="" data-buttons="pill" data-radius="soft" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
        <link rel="preload" href="/fonts/outfit.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        {children}
        <BackToTop />
        <SoundEffects />
        <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
