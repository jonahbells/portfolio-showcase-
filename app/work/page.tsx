import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WorkArchive from "@/components/WorkArchive";

export const metadata: Metadata = {
  title: "All projects | Jonah del Rosario",
  description:
    "Case studies in Jonah del Rosario’s portfolio: multi-channel e-commerce (EC ONE), VoIP mobile & web monorepo (ChakuAD), health tracking (Genki Tracker), and loyalty rewards (Perks Mania).",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "All projects | Jonah del Rosario",
    description:
      "Fullstack web and mobile case studies across e-commerce, VoIP, health tracking, and loyalty rewards.",
    url: "/work",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "All projects | Jonah del Rosario",
    description:
      "Fullstack web and mobile case studies across e-commerce, VoIP, health tracking, and loyalty rewards.",
  },
};

export default function WorkPage() {
  return (
    <div className="relative isolate">
      <Navigation />
      <main id="main" tabIndex={-1} className="work-page">
        <WorkArchive />
      </main>
      <Footer />
    </div>
  );
}
