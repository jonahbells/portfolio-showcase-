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

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  initials: string;
  role: string;
  project: string;
  projectSlug: string;
  projectIcon?: string;
  projectIconFill?: boolean;
  projectIconBg?: string;
  year: string;
};

// Sample client feedback tied to featured projects — swap names and quotes once confirmed.
export const testimonials: Testimonial[] = [
  {
    id: "cyber-connect",
    quote:
      "Jonah brought orders, inventory, ads, and P&L from LINE, Shopify, and Amazon into one calm real-time dashboard. He thinks through the data model as carefully as the interface, so the system stayed fast and easy for our team to run daily.",
    author: "Masayuki Kimura",
    initials: "MK",
    role: "Founder, Owner",
    project: "Cyber Connect",
    projectSlug: "cyber-connect",
    projectIcon: "/projects/ec-one.svg",
    year: "2026",
  },
  {
    id: "chaku-ad",
    quote:
      "Owning the React Native VoIP app, Next.js admin portal, and Firebase/Twilio backend inside one monorepo saved us months of coordination. Every release across the App Store and Google Play landed cleanly without back-and-forth.",
    author: "Haruka Tanaka",
    initials: "HT",
    role: "Operations Director, ChakuAD",
    project: "ChakuAD",
    projectSlug: "chaku-ad",
    projectIcon: "/projects/chaku-ad.png",
    year: "2026",
  },
  {
    id: "perks-mania",
    quote:
      "From interactive merchant maps to QR point scanning and tiered redemptions, Jonah turned a complex loyalty flow into an app that feels effortless to use. Communication was clear from kickoff through store launch.",
    author: "Paul Simon",
    initials: "PS",
    role: "Founder, Perks Mania",
    project: "Perks Mania",
    projectSlug: "perks-mania",
    projectIcon: "/projects/perksmania.png",
    projectIconFill: true,
    projectIconBg: "#3843d2",
    year: "2026",
  },
];

export const contactEmail = "delrosariojonahagliam@gmail.com";

// Missing destinations are omitted from the page until supplied.
export const resumeUrl: string | null = null;
export const socialLinks: { label: string; url: string }[] = [];
