/**
 * One-time utility to set a bcrypt password for an existing Dataverse contact.
 *
 * Usage:
 *   node --env-file=../.env scripts/set-password.js <email> <password>
 *
 * Example:
 *   node --env-file=../.env scripts/set-password.js viveklokadiya@gmail.com MySecret123
 */

import bcrypt from "bcryptjs";
import { getContactForAuth, updateContactPassHash } from "../src/services/dataverse/contactService.js";

const BCRYPT_ROUNDS = 12;

const [email, password] = process.argv.slice(2);

if (!email || !password) {
  console.error("Usage: node --env-file=../.env scripts/set-password.js <email> <password>");
  process.exit(1);
}

if (password.length < 8) {
  console.error("Error: Password must be at least 8 characters.");
  process.exit(1);
}

console.log(`Looking up contact: ${email}`);
const contact = await getContactForAuth(email.trim().toLowerCase());

if (!contact) {
  console.error(`Error: No contact found for email "${email}".`);
  process.exit(1);
}

console.log(`Found: ${contact.fullName} (${contact.id})`);
console.log("Hashing password...");

const hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
await updateContactPassHash(contact.id, hash);

console.log(`✓ Password set successfully for ${contact.fullName}`);
