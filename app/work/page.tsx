import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GridBackground from "@/components/GridBackground";
import WorkArchive from "@/components/WorkArchive";

export const metadata: Metadata = {
  title: "All projects | Jonah del Rosario",
  description:
    "Every project in Jonah del Rosario’s portfolio: trading analytics, headless commerce, infrastructure monitoring, and real-time collaboration.",
  openGraph: {
    title: "All projects | Jonah del Rosario",
    description: "Fullstack projects across trading, commerce, infrastructure, and collaboration.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary", title: "All projects | Jonah del Rosario" },
};

export default function WorkPage() {
  return (
    <div className="relative isolate">
      <GridBackground className="fixed -z-10" />
      <Navigation />
      <main id="main" tabIndex={-1} className="work-page">
        <WorkArchive />
      </main>
      <Footer />
    </div>
  );
}
