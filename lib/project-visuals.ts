const accents: Record<string, string> = {
  "ec-one": "var(--dot-econe)",
  "chaku-ad": "var(--dot-chakuad)",
  "genki-tracker": "var(--dot-cloudpulse)",
  "perks-mania": "var(--dot-collabra)",
};

export function projectAccent(slug: string) {
  return accents[slug] ?? "var(--accent)";
}

export function projectMonogram(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length > 1) {
    return words.map((word) => word[0]).join("").slice(0, 2).toUpperCase();
  }
  return title.slice(0, 2).toUpperCase();
}
