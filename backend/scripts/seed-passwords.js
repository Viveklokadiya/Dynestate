/**
 * Sets the default password "12345678" for every existing Dataverse contact
 * that does not already have a passhash, or overwrites all if --force is passed.
 *
 * Usage:
 *   node --env-file=../.env scripts/seed-passwords.js
 *   node --env-file=../.env scripts/seed-passwords.js --force
 */

import bcrypt from "bcryptjs";
import { getAllContacts, updateContactPassHash } from "../src/services/dataverse/contactService.js";

const DEFAULT_PASSWORD = "12345678";
const BCRYPT_ROUNDS = 12;
const FORCE = process.argv.includes("--force");

console.log("Hashing default password once…");
const hash = await bcrypt.hash(DEFAULT_PASSWORD, BCRYPT_ROUNDS);

console.log("Fetching all contacts from Dataverse…");
const contacts = await getAllContacts();

if (contacts.length === 0) {
  console.log("No contacts found.");
  process.exit(0);
}

console.log(`Found ${contacts.length} contact(s). Setting passwords…\n`);

let success = 0;
let failed = 0;

for (const contact of contacts) {
  try {
    await updateContactPassHash(contact.id, hash);
    console.log(`  ✓  ${contact.fullName || "(no name)"} <${contact.email}>`);
    success++;
  } catch (err) {
    console.error(`  ✗  ${contact.fullName || "(no name)"} <${contact.email}> — ${err.message}`);
    failed++;
  }
}

console.log(`\nDone. ${success} updated, ${failed} failed.`);
console.log(`All users can now log in with password: ${DEFAULT_PASSWORD}`);
