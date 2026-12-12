import { KEYS, readJson, writeValue } from "./storage.js";
import { isValidEmail } from "../utils/validation.js";
import { programOptions } from "../data/programs.js";
export async function saveInquiry({
  name = "",
  email = "",
  phone = "",
  program = "",
  message = "",
}) {
  if (!name.trim() || !phone.trim() || !message.trim())
    throw new Error("Please fill in your name, phone number, and message.");
  if (!isValidEmail(email))
    throw new Error("Please enter a valid email address.");
  if (!programOptions.some((option) => option.value === program))
    throw new Error("Please select a valid program.");
  // A local asynchronous demo, not a request to a coaching service.
  await new Promise((resolve) => setTimeout(resolve, 500));
  const records = readJson(KEYS.inquiries, []);
  if (!Array.isArray(records))
    throw new Error(
      "Saved inquiries have an invalid format. Existing data has not been replaced.",
    );
  const inquiry = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    program,
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };
  records.push(inquiry);
  writeValue(KEYS.inquiries, JSON.stringify(records));
  return inquiry;
}
