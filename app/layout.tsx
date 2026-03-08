import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JD | Fullstack Developer & Software Engineer",
  description:
    "Fullstack developer crafting high-performance web applications with modern technologies. From pixel-perfect frontends to scalable backend systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
