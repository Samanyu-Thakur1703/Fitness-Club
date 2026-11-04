import {
  KEYS,
  readValue,
  writeValue,
  removeValue,
  readStore,
  saveStore,
} from "./storage.js";
import { isValidEmail } from "../utils/validation.js";
const encoder = new TextEncoder();
const hex = (buffer) =>
  Array.from(new Uint8Array(buffer), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
async function hashPassword(password, salt, algorithm) {
  if (algorithm !== "PBKDF2-SHA256-210000")
    return hex(
      await crypto.subtle.digest(
        "SHA-256",
        encoder.encode(salt + ":" + password),
      ),
    );
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  return hex(
    await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: encoder.encode(salt),
        iterations: 210000,
        hash: "SHA-256",
      },
      key,
      256,
    ),
  );
}
function publicAccount({
  passwordHash,
  passwordSalt,
  passwordAlgorithm,
  ...account
}) {
  return account;
}
export async function currentUser() {
  const store = readStore();
  const id = readValue(KEYS.session);
  const account = store.users.find((u) => u.id === id);
  if (id && !account) removeValue(KEYS.session);
  return account ? publicAccount(account) : null;
}
export async function register({ name = "", email = "", password = "" }) {
  name = name.trim();
  email = email.trim().toLowerCase();
  if (!name) throw new Error("Please enter your full name.");
  if (!isValidEmail(email))
    throw new Error("Please enter a valid email address.");
  if (password.length < 8)
    throw new Error("Password must be at least 8 characters.");
  const passwordSalt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const passwordAlgorithm = "PBKDF2-SHA256-210000";
  const passwordHash = await hashPassword(
    password,
    passwordSalt,
    passwordAlgorithm,
  );
  const store = readStore();
  if (store.users.some((u) => u.email.trim().toLowerCase() === email))
    throw new Error("An account with that email already exists.");
  const account = {
    id: "usr_" + crypto.randomUUID(),
    email,
    passwordHash,
    passwordSalt,
    passwordAlgorithm,
    name,
    createdAt: new Date().toISOString(),
    memberSince: new Date().toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    }),
  };
  store.users.push(account);
  saveStore(store);
  return publicAccount(account);
}
export async function login({ email = "", password = "" }) {
  if (!email.trim() || !password)
    throw new Error("Email and password are required.");
  const account = readStore().users.find(
    (u) => u.email.trim().toLowerCase() === email.trim().toLowerCase(),
  );
  if (
    !account ||
    (await hashPassword(
      password,
      account.passwordSalt,
      account.passwordAlgorithm,
    )) !== account.passwordHash
  )
    throw new Error("Incorrect email or password.");
  writeValue(KEYS.session, account.id);
  return publicAccount(account);
}
export async function logout() {
  removeValue(KEYS.session);
}
