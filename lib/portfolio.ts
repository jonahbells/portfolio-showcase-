export type ProjectStores = {
  apple?: boolean;
  google?: boolean;
  region?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  icon?: string;
  iconFill?: boolean;
  iconBg?: string;
  url?: string;
  stores?: ProjectStores;
};

export const projects: Project[] = [
  {
    slug: "ec-one",
    title: "EC ONE",
    category: "Multi-channel e-commerce",
    year: "2026",
    description:
      "A multi-channel e-commerce platform unifying orders, inventory, ads, CRM, and P&L in one dashboard, built with Next.js, WebSocket, and Supabase with LINE, Shopify, and Amazon integrations.",
    tags: ["Next.js", "WebSocket", "Supabase", "LINE", "Shopify", "Amazon"],
    icon: "/projects/ec-one.svg",
    url: "https://econe-cloud.com/",
  },
  {
    slug: "chaku-ad",
    title: "ChakuAD",
    category: "Mobile & web monorepo",
    year: "2026",
    description:
      "A fullstack monorepo with a React Native (Expo) VoIP calling app, a Next.js admin & business portal, and Firebase Functions for Twilio calls, location-based ads, and QR rewards.",
    tags: ["React Native", "Expo", "Next.js", "Twilio Voice", "Firebase", "TypeScript"],
    icon: "/projects/chaku-ad.png",
    url: "https://chaku-ad.vercel.app/",
    stores: {
      apple: true,
      google: true,
      region: "Japan",
    },
  },
  {
    slug: "genki-tracker",
    title: "Genki Tracker",
    category: "Health & wellness mobile",
    year: "2026",
    description:
      "A local-first React Native (Expo) health app with custom Swift and Kotlin audio modules for laughter tracking, mood check-ins, ESM reminders, QR rewards, and queued Supabase sync.",
    tags: ["React Native", "Expo", "Supabase", "Swift", "Kotlin", "TypeScript"],
    icon: "/projects/genki-tracker.png",
    iconFill: true,
  },
  {
    slug: "perks-mania",
    title: "Perks Mania",
    category: "Loyalty & rewards app",
    year: "2026",
    description:
      "A digital loyalty and rewards mobile app for discovering nearby partner merchants on interactive maps, scanning QR codes to earn points, and redeeming tiered perks.",
    tags: ["React Native", "Expo", "TypeScript", "Firebase", "Maps", "QR Rewards"],
    icon: "/projects/perksmania.png",
    iconFill: true,
    iconBg: "#3843d2",
    url: "https://www.perksmania.com/",
    stores: {
      apple: true,
      google: true,
      region: "Philippines",
    },
  },
];

export const featuredProjects = projects.slice(0, 4);

export const contactEmail = "delrosariojonahagliam@gmail.com";

// Missing destinations are omitted from the page until supplied.
export const resumeUrl: string | null = null;
export const socialLinks: { label: string; url: string }[] = [];
