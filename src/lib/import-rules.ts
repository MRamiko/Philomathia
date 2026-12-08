import { MOOD_TAGS } from "./config";
export const LANGUAGES = [
  "fr",
  "it",
  "de",
  "es",
  "ja",
  "ko",
  "ru",
  "pl",
  "sv",
  "da",
  "fi",
  "tr",
  "fa",
  "zh",
  "hi",
  "uk",
  "cs",
  "hu",
  "ro",
  "el",
  "hy",
  "az",
  "pt",
];
export const SUBJECTS = [
  "fiction",
  "classic literature",
  "science fiction",
  "fantasy",
  "mystery",
  "crime",
  "psychological fiction",
  "magic realism",
  "philosophy",
  "psychology",
  "history",
  "biography",
  "poetry",
  "political science",
  "existentialism",
  "absurdist fiction",
  "historical fiction",
  "short stories",
  "drama",
  "essays",
];
export const PASSES = [
  { id: "A", provider: "tmdb", label: "International films", target: 2000 },
  { id: "B", provider: "tmdb", label: "Film language variety", target: 2000 },
  { id: "C", provider: "tmdb", label: "Georgian films", target: 0 },
  { id: "D", provider: "openlibrary", label: "International books", target: 2000 },
  { id: "E", provider: "openlibrary", label: "Georgian books", target: 0 },
];
export const MOOD_RULES: Record<string, string[]> = {
  drama: ["quiet", "melancholic", "tender"],
  comedy: ["funny", "hopeful", "satirical"],
  romance: ["romantic", "tender", "hopeful"],
  thriller: ["suspenseful", "dark", "mysterious"],
  crime: ["dark", "suspenseful", "mysterious"],
  mystery: ["mysterious", "suspenseful", "mind-bending"],
  "science fiction": ["mind-bending", "epic", "philosophical"],
  fantasy: ["epic", "hopeful", "mysterious"],
  adventure: ["epic", "hopeful", "family"],
  animation: ["family", "funny", "hopeful"],
  horror: ["dark", "suspenseful", "isolating"],
  war: ["political", "dark", "melancholic"],
  history: ["political", "nostalgic", "slow"],
  biography: ["quiet", "nostalgic", "tender"],
  poetry: ["quiet", "slow", "melancholic"],
  philosophy: ["philosophical", "quiet", "mind-bending"],
  psychology: ["philosophical", "isolating", "mind-bending"],
  "political science": ["political", "philosophical", "dark"],
  "absurdist fiction": ["satirical", "isolating", "philosophical"],
  fiction: ["quiet", "tender", "hopeful"],
  winter: ["winter"],
  rural: ["rural"],
  memory: ["nostalgic"],
  satire: ["satirical", "funny", "political"],
};
export const normalizeTitle = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
export function mappedMoods(tags: string[]) {
  return [
    ...new Set(
      tags.flatMap((t) =>
        Object.entries(MOOD_RULES)
          .filter(([k]) => t.toLowerCase().includes(k))
          .flatMap(([, v]) => v),
      ),
    ),
  ]
    .filter((t) => MOOD_TAGS.includes(t))
    .slice(0, 5);
}
export function moodsFor(tags: string[]) {
  const direct = mappedMoods(tags);
  return [
    ...new Set([
      ...direct,
      ...(MOOD_RULES[tags[0]?.toLowerCase() ?? ""] ?? MOOD_RULES["fiction"] ?? []),
    ]),
  ].slice(0, 5);
}
export function validIsbn(raw: string): string | null {
  const s = raw.replace(/[\s-]/g, "").toUpperCase();
  if (/^\d{9}[\dX]$/.test(s)) {
    const sum = [...s].reduce((a, c, i) => a + (c === "X" ? 10 : Number(c)) * (10 - i), 0);
    return sum % 11 === 0 ? s : null;
  }
  if (/^\d{13}$/.test(s)) {
    const sum = [...s].reduce((a, c, i) => a + Number(c) * (i % 2 ? 3 : 1), 0);
    return sum % 10 === 0 ? s : null;
  }
  return null;
}
