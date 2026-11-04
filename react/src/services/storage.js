import { seed } from "../data/seed.js";
export const KEYS = {
  users: "vybe-users",
  session: "vybe-session",
  theme: "vybe-theme",
  inquiries: "vybe-inquiries",
};
export function readValue(key) {
  try {
    return globalThis.localStorage.getItem(key);
  } catch {
    throw new Error(
      "Browser storage is unavailable. Please enable local storage for this site.",
    );
  }
}
export function writeValue(key, value) {
  try {
    globalThis.localStorage.setItem(key, value);
  } catch {
    throw new Error(
      "Your data could not be saved. Browser storage may be full or disabled.",
    );
  }
}
export function removeValue(key) {
  try {
    globalThis.localStorage.removeItem(key);
  } catch {
    throw new Error(
      "Browser storage is unavailable. Your session could not be cleared.",
    );
  }
}
export function readJson(key, fallback) {
  const raw = readValue(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(
      "Saved data is invalid (" +
        key +
        "). Export or back up your browser data before clearing it.",
    );
  }
}
export function saveStore(store) {
  writeValue(KEYS.users, JSON.stringify(store));
}
export function readStore() {
  const raw = readValue(KEYS.users);
  let store = raw === null ? structuredClone(seed) : readJson(KEYS.users, null);
  if (raw === null) saveStore(store);
  if (
    !store ||
    !Array.isArray(store.users) ||
    !store.users.every(
      (u) =>
        u &&
        typeof u.id === "string" &&
        typeof u.email === "string" &&
        typeof u.name === "string" &&
        u.name.trim() &&
        typeof u.passwordHash === "string" &&
        typeof u.passwordSalt === "string",
    )
  ) {
    throw new Error(
      "Saved accounts have an invalid format. Existing data has not been replaced.",
    );
  }
  // Repair only the shipped demo hash; never reset registered accounts.
  const demo = store.users.find(
    (u) => u.id === "usr_0001" && u.email === "athlete@thevybe.com",
  );
  if (
    demo?.passwordHash ===
      "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8" &&
    demo.passwordSalt === "vybe-salt-a1b2"
  ) {
    demo.passwordHash = seed.users[0].passwordHash;
    saveStore(store);
  }
  return store;
}
