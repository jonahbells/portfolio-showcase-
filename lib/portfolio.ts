export type ProjectPlatform = "Web" | "Mobile";

export type ProjectStores = {
  apple?: boolean;
  google?: boolean;
  appleUrl?: string;
  googleUrl?: string;
  region?: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  platforms: ProjectPlatform[];
  year: string;
  client: string;
  role: string;
  description: string;
  overview: string;
  challenge: string;
  architecture: string[];
  highlights: string[];
  tags: string[];
  icon?: string;
  iconFill?: boolean;
  iconBg?: string;
  url?: string;
  stores?: ProjectStores;
  screenshots?: ProjectScreenshot[];
};

export const siteUrl =
  "https://portfolio-showcase-delrosariojonahagliam-gmailcoms-projects.vercel.app";

export const projects: Project[] = [
  {
    slug: "ec-one",
    title: "EC ONE",
    category: "Multi-channel e-commerce",
    platforms: ["Web"],
    year: "2026",
    client: "CyberConnect Inc. (Japan)",
    role: "Fullstack Engineer",
    description:
      "A multi-channel e-commerce platform unifying orders, inventory, ads, CRM, and P&L in one dashboard, built with Next.js, WebSocket, and Supabase with LINE, Shopify, and Amazon integrations.",
    overview:
      "EC ONE is a Japanese-language SaaS operations dashboard built for e-commerce teams selling across multiple storefronts. Instead of jumping between disconnected seller portals, operators monitor orders, stock levels, ad performance, customer records, and daily P&L from one real-time workspace.",
    challenge:
      "Each sales channel—LINE, Shopify, and Amazon—exposes different webhook payloads, inventory sync cadence, and order lifecycles. The platform needed a unified relational model and live update layer that kept operators looking at fresh numbers without sacrificing dashboard responsiveness.",
    architecture: [
      "Next.js App Router frontend deployed on Vercel with modular operational views for orders, inventory, CRM, ads, and P&L.",
      "Supabase (PostgreSQL) data layer unifying multi-channel catalog, order state, customer timelines, and financial rollups.",
      "WebSocket live event streaming to push incoming orders and stock adjustments to active operator sessions.",
      "Dedicated integration pipelines synchronizing data across LINE, Shopify, and Amazon seller APIs.",
    ],
    highlights: [
      "Consolidated five day-to-day workflows (orders, inventory, ads, CRM, and P&L) into a single calm interface.",
      "Designed the underlying relational schema alongside the UI so complex cross-channel reporting stayed fast.",
      "Built and shipped for Japanese e-commerce operators at CyberConnect Inc.",
    ],
    tags: ["Next.js", "WebSocket", "Supabase", "LINE", "Shopify", "Amazon"],
    icon: "/projects/ec-one.svg",
    url: "https://econe-cloud.com/",
  },
  {
    slug: "chaku-ad",
    title: "ChakuAD",
    category: "Mobile & web monorepo",
    platforms: ["Mobile", "Web"],
    year: "2026",
    client: "CyberConnect Inc. (Japan)",
    role: "Lead Fullstack & Mobile Engineer",
    description:
      "A fullstack monorepo with a React Native (Expo) VoIP calling app, a Next.js admin & business portal, and Firebase Functions for Twilio calls, location-based ads, disaster management, and QR rewards.",
    overview:
      "ChakuAD pairs a consumer VoIP calling and disaster-management mobile application with a business and operations web portal. Users make calls, engage with location-aware ads, receive disaster alerts, and collect QR rewards while businesses manage campaigns from the web.",
    challenge:
      "Coordinating mobile VoIP call states, serverless call routing, location-based ad delivery, and partner portal controls across separate repositories creates constant schema drift and release friction.",
    architecture: [
      "Unified TypeScript monorepo sharing domain types and validation across the Expo mobile app, Next.js portal, and backend functions.",
      "React Native (Expo) iOS and Android client integrating Twilio Voice for reliable VoIP calling alongside QR scanning and location triggers.",
      "Firebase Functions backend orchestrating Twilio call flows, campaign targeting, disaster alerts, and reward issuance.",
      "Next.js admin and business portal for campaign management, partner onboarding, and operational monitoring.",
    ],
    highlights: [
      "Owned mobile, web portal, and serverless backend end-to-end inside a single TypeScript monorepo.",
      "Shipped production builds to both the Apple App Store and Google Play in Japan.",
      "Eliminated cross-team integration drift by sharing contracts directly between app, portal, and cloud functions.",
    ],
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
    platforms: ["Mobile", "Web"],
    year: "2026",
    client: "CyberConnect Inc. (Japan)",
    role: "Mobile & Fullstack Engineer",
    description:
      "A local-first React Native (Expo) health app with custom Swift and Kotlin audio modules for AirPods motion and voice laughter tracking, mood check-ins, ESM reminders, QR rewards, and queued Supabase sync.",
    overview:
      "Genki Tracker is a daily wellness mobile app and web companion focused on tracking laughter and emotional well-being. It combines passive audio/motion detection with structured Experience Sampling Method (ESM) check-ins and QR-based engagement rewards.",
    challenge:
      "Standard cross-platform React Native libraries do not expose low-level audio capture and AirPods motion signals needed for reliable laughter detection, and wellness check-ins must never be lost when users are offline.",
    architecture: [
      "React Native (Expo) mobile client paired with custom native Swift (iOS) and Kotlin (Android) modules for voice and AirPods motion detection.",
      "Local-first persistence with an offline sync queue that reliably flushes check-ins and event logs to Supabase when connectivity returns.",
      "Scheduled ESM (Experience Sampling Method) notifications for timely mood check-ins plus QR reward redemption.",
      "Next.js web companion for viewing longitudinal health and engagement activity.",
    ],
    highlights: [
      "Authored custom Swift and Kotlin native modules bridged cleanly into an Expo workflow.",
      "Engineered a local-first sync queue so mood check-ins and detection events stay resilient offline.",
      "Delivered both mobile (iOS & Android) and web surfaces end-to-end.",
    ],
    tags: ["React Native", "Expo", "Supabase", "Swift", "Kotlin", "TypeScript"],
    icon: "/projects/genki-tracker.png",
    iconFill: true,
  },
  {
    slug: "perks-mania",
    title: "Perks Mania",
    category: "Loyalty & rewards app",
    platforms: ["Mobile"],
    year: "2026",
    client: "PerksMania Marketing Corp. (Philippines)",
    role: "Fullstack Mobile Engineer",
    description:
      "A digital loyalty and rewards mobile app for discovering nearby partner merchants on interactive maps, scanning QR codes to earn points, and redeeming tiered perks.",
    overview:
      "Perks Mania connects everyday shoppers in the Philippines with partner merchants through a unified mobile loyalty experience. Members discover nearby offers on an interactive map, scan QR codes at checkout to collect points, and unlock tiered perks.",
    challenge:
      "Merchant discovery, real-time point balances, and QR redemptions need to feel instant at the counter while keeping transaction state consistent and secure across concurrent scans.",
    architecture: [
      "React Native (Expo) iOS and Android app featuring interactive merchant maps, QR scanning, wallet history, and tiered perk redemption.",
      "Node.js backend combining MongoDB and PostgreSQL with WebSocket-based real-time updates and notifications.",
      "AWS Cloud deployment architected for availability, security, and maintainable release operations.",
    ],
    highlights: [
      "Built the end-to-end consumer mobile app and cloud backend from kickoff through store launch.",
      "Shipped on both the Apple App Store and Google Play in the Philippines.",
      "Delivered real-time point updates and notifications so checkout redemptions feel immediate.",
    ],
    tags: ["React Native", "Expo", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Maps", "QR Rewards"],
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

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "cyber-connect",
    role: "Software Engineer",
    company: "CyberConnect Inc.",
    location: "Japan · Remote",
    period: "2025 – 2026 · 1 yr",
    summary:
      "Built and shipped production web and mobile products across multi-channel e-commerce, VoIP calling, and wellness tracking.",
    highlights: [
      "Architected EC ONE, a Japanese-language Next.js + Supabase SaaS unifying LINE, Shopify, and Amazon operations.",
      "Delivered ChakuAD (React Native/Expo VoIP & disaster management app + Next.js portal + Firebase/Twilio backend) to iOS and Android.",
      "Built Genki Tracker with custom Swift and Kotlin audio/AirPods motion modules and queued Supabase sync.",
    ],
  },
  {
    id: "perks-mania",
    role: "Full-Stack Developer (Freelance)",
    company: "PerksMania Marketing Corp.",
    location: "Quezon City, Philippines",
    period: "Jun 2025 – Present",
    summary:
      "Leading end-to-end engineering for the Perks Mania mobile loyalty platform across app, backend, and AWS infrastructure.",
    highlights: [
      "Built the React Native (Expo) iOS & Android app with interactive merchant maps, QR scanning, and tiered perk redemption.",
      "Engineered the Node.js backend with MongoDB, PostgreSQL, and WebSockets, deployed on AWS Cloud.",
    ],
  },
  {
    id: "converge-ict",
    role: "Senior Software Engineer",
    company: "Converge ICT Solutions Inc.",
    location: "Pasig City, Philippines",
    period: "Jun 2022 – May 2025 · 3 yrs",
    summary:
      "Built enterprise payment gateways, Salesforce CRMS integrations, and internal/public web platforms at nationwide ISP scale.",
    highlights: [
      "Developed MuleSoft Anypoint payment APIs integrating RCBC, GCash, and InstaPay, plus Pulse 2.0 CRMS Salesforce integrations.",
      "Revamped the company website with Next.js, Directus CMS, and GraphQL; built an AWS Lex/Lambda chatbot and a Vue.js/MongoDB Legal Registry CMS.",
    ],
  },
];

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

export const testimonials: Testimonial[] = [
  {
    id: "ec-one",
    quote:
      "Jonah brought orders, inventory, ads, and P&L from LINE, Shopify, and Amazon into one calm real-time dashboard. He thinks through the data model as carefully as the interface, so the system stayed fast and easy for our team to run daily.",
    author: "Masayuki Kimura",
    initials: "MK",
    role: "Founder, Owner · CyberConnect Inc.",
    project: "EC ONE",
    projectSlug: "ec-one",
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

export const availability = {
  status: "Open to full-time roles & select freelance",
  location: "Pasig City, Philippines (GMT+8)",
};

export const resumeUrl: string | null = "/jonah-delrosario-resume.pdf";

export const socialLinks: { label: string; url: string }[] = [
  { label: "GitHub", url: "https://github.com/jonahbells" },
];
