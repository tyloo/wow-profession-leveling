import type { ProfessionMeta, ProfessionSlug } from "./types";

export const professions: ProfessionMeta[] = [
  {
    slug: "alchemy",
    name: "Alchemy",
    icon: "🧪",
    color: "#B39EB5",
  },
  {
    slug: "blacksmithing",
    name: "Blacksmithing",
    icon: "⚒️",
    color: "#8B8B8B",
  },
  {
    slug: "cooking",
    name: "Cooking",
    icon: "🍖",
    color: "#C7854C",
  },
  {
    slug: "enchanting",
    name: "Enchanting",
    icon: "✨",
    color: "#6495ED",
  },
  {
    slug: "engineering",
    name: "Engineering",
    icon: "⚙️",
    color: "#D4A54E",
  },
  {
    slug: "first-aid",
    name: "First Aid",
    icon: "🩹",
    color: "#E06666",
  },
  {
    slug: "jewelcrafting",
    name: "Jewelcrafting",
    icon: "💎",
    color: "#FF69B4",
  },
  {
    slug: "leatherworking",
    name: "Leatherworking",
    icon: "🦴",
    color: "#8B6914",
  },
  {
    slug: "tailoring",
    name: "Tailoring",
    icon: "🧵",
    color: "#9B59B6",
  },
];

export function getProfessionBySlug(slug: string): ProfessionMeta | undefined {
  return professions.find((p) => p.slug === slug);
}

export function isValidProfessionSlug(slug: string): slug is ProfessionSlug {
  return professions.some((p) => p.slug === slug);
}
