const WGER_BASE_URL = "https://wger.de/api/v2/exerciseinfo/";

export const EXERCISE_CATEGORIES = [
  "All",
  "Arms",
  "Legs",
  "Chest",
  "Back",
  "Abs",
  "Shoulders",
  "Calves",
];

function stripHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeExercise(item) {
  const translations = Array.isArray(item?.translations)
    ? item.translations
    : [];
  const english =
    translations.find((t) => t?.language === 2 && t?.name) ||
    translations.find((t) => t?.name) ||
    null;

  const name = (english?.name || item?.name || "Unnamed Exercise").trim();
  const rawDescription = english?.description || item?.description || "";
  const description =
    stripHtml(rawDescription) ||
    "Compound or isolation movement fetched live from the Wger exercise database.";

  const category = item?.category?.name || "General";
  const muscles = Array.isArray(item?.muscles)
    ? item.muscles.map((m) => m?.name_en || m?.name).filter(Boolean)
    : [];
  const equipment = Array.isArray(item?.equipment)
    ? item.equipment.map((e) => e?.name).filter(Boolean)
    : [];

  return {
    id: item?.id ?? name,
    name,
    category,
    description,
    muscles,
    equipment,
  };
}

/**
 * Fetch exercises from the public Wger REST API and normalize each record.
 */
export async function fetchExercises({ limit = 24, signal } = {}) {
  const url = `${WGER_BASE_URL}?language=2&limit=${encodeURIComponent(limit)}`;
  const response = await fetch(url, {
    signal,
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(
      `Unable to load exercises (HTTP ${response.status}). Please try again.`,
    );
  }

  const data = await response.json();
  const results = Array.isArray(data?.results) ? data.results : [];
  return results.map(normalizeExercise);
}
