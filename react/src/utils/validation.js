// Simple "something@something.something" check used by sign-up and the contact form.
export function isValidEmail(email) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());
}
