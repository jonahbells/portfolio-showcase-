import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  title: "Experience | Jonah del Rosario",
  description:
    "Work experience of Jonah del Rosario — Senior Fullstack & Mobile Engineer across CyberConnect Inc. (Japan), PerksMania Marketing Corp., and Converge ICT Solutions Inc.",
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Experience | Jonah del Rosario",
    description:
      "6+ years building web applications, React Native mobile apps, and enterprise integrations across Japan and the Philippines.",
    url: "/experience",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Experience | Jonah del Rosario",
    description:
      "6+ years building web applications, React Native mobile apps, and enterprise integrations across Japan and the Philippines.",
  },
};

export default function ExperiencePage() {
  return (
    <div className="relative isolate">
      <Navigation />
      <main id="main" tabIndex={-1} className="work-page">
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
