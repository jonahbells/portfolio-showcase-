const accents: Record<string, string> = {
  tradeflow: "#e8ff47",
  nexora: "#47ffca",
  cloudpulse: "#ffb347",
  collabra: "#ff8a5c",
};

export function projectAccent(slug: string) {
  return accents[slug] ?? "#e8ff47";
}

export function projectMonogram(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length > 1) {
    return words.map((word) => word[0]).join("").slice(0, 2).toUpperCase();
  }
  return title.slice(0, 2).toUpperCase();
}
