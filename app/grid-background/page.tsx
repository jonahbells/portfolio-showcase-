import type { Metadata } from "next";
import Link from "next/link";
import GridBackgroundDemo from "@/components/grid-background-demo";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Grid Background | Jonah del Rosario",
  description: "The supplied Aceternity grid background in light and dark mode.",
};

export default function GridBackgroundPage() {
  return (
    <main>
      <h1 className="sr-only">Grid background demo</h1>
      <div className="fixed right-6 top-4 z-50 flex items-center gap-4">
        <Link href="/" className="btn btn--secondary">Portfolio</Link>
        <ThemeToggle />
      </div>
      <GridBackgroundDemo />
    </main>
  );
}
