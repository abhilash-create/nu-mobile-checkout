/**
 * checkEmailExists – mock email-existence check.
 *
 * Simulates a 600 ms network round-trip.
 * Returns true for known existing accounts, false for new accounts.
 *
 * Replace with a real API call (POST /auth/check-email) in production.
 *
 * Test accounts
 * ─────────────
 *   john@example.com  →  existing user (returns true)
 *   jane@example.com  →  existing user (returns true)
 *   anything else     →  new user      (returns false)
 */
const EXISTING_EMAILS = new Set([
  'john@example.com',
  'jane@example.com',
]);

export async function checkEmailExists(email) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return EXISTING_EMAILS.has(email.toLowerCase().trim());
}
