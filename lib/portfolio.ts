// Existing portfolio content, retained without adding results or ownership claims.
// Supply verified project URLs, screenshots, role, decisions, and outcomes next.
export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    slug: "tradeflow",
    title: "TradeFlow",
    category: "Trading analytics",
    year: "2025",
    description: "A trading dashboard with live market data and portfolio tracking, connected to WebSocket feeds and a Node.js backend.",
    tags: ["Next.js", "Node.js", "WebSocket", "PostgreSQL"],
  },
  {
    slug: "nexora",
    title: "Nexora",
    category: "E-commerce",
    year: "2025",
    description: "A headless storefront with a custom CMS, real-time inventory management, and Stripe payments.",
    tags: ["React", "Python", "Redis", "Stripe API"],
  },
  {
    slug: "cloudpulse",
    title: "CloudPulse",
    category: "Infrastructure monitoring",
    year: "2024",
    description: "A monitoring platform that brings logs, alerts, and system health dashboards together for distributed services.",
    tags: ["TypeScript", "Docker", "AWS", "GraphQL"],
  },
  {
    slug: "collabra",
    title: "Collabra",
    category: "Real-time collaboration",
    year: "2024",
    description: "A shared document editor with presence indicators, version history, and CRDTs for concurrent editing.",
    tags: ["Next.js", "WebRTC", "MongoDB", "Socket.io"],
  },
];

export const featuredProjects = projects.slice(0, 3);

export const contactEmail = "delrosariojonahagliam@gmail.com";

// Missing destinations are omitted from the page until supplied.
export const resumeUrl: string | null = null;
export const socialLinks: { label: string; url: string }[] = [];
