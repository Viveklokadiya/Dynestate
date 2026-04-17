import { HttpError } from "../../utils/httpError.js";
import { escapeODataString } from "../../utils/odata.js";
import { dataverseRequest, extractCollection } from "./dataverseClient.js";

const CONTACT_ENTITY_SET = "contacts";
const CONTACT_FIELDS = Object.freeze({
  id:                "contactid",
  fullName:          "fullname",
  firstName:         "firstname",
  lastName:          "lastname",
  email:             "emailaddress1",
  passHash:          "dyn_passhash",
  mobile:            "mobilephone",
  clientType:        "dyn_clienttype",
  preferredLocation: "dyn_preferredlocation",
  budgetMin:         "dyn_budgetmin",
  budgetMax:         "dyn_budgetmax",
});

export async function getContactByEmail(email) {
  if (!email) {
    throw new HttpError(401, "User email is required to resolve a Dataverse contact.");
  }

  const select = [
    CONTACT_FIELDS.id, CONTACT_FIELDS.fullName, CONTACT_FIELDS.firstName,
    CONTACT_FIELDS.lastName, CONTACT_FIELDS.email, CONTACT_FIELDS.mobile,
    CONTACT_FIELDS.clientType, CONTACT_FIELDS.preferredLocation,
    CONTACT_FIELDS.budgetMin, CONTACT_FIELDS.budgetMax
  ].join(",");

  const response = await dataverseRequest(CONTACT_ENTITY_SET, {
    query: {
      $select: select,
      $filter: `${CONTACT_FIELDS.email} eq '${escapeODataString(email)}'`,
      $top: "1"
    }
  });

  const [contact] = extractCollection(response);

  if (!contact) {
    throw new HttpError(404, `No Dataverse contact was found for email ${email}.`);
  }

  return {
    id:                contact[CONTACT_FIELDS.id]                || null,
    fullName:          contact[CONTACT_FIELDS.fullName]          || null,
    firstName:         contact[CONTACT_FIELDS.firstName]         || null,
    lastName:          contact[CONTACT_FIELDS.lastName]          || null,
    email:             contact[CONTACT_FIELDS.email]             || null,
    mobile:            contact[CONTACT_FIELDS.mobile]            || null,
    clientType:        contact[CONTACT_FIELDS.clientType]        || null,
    preferredLocation: contact[CONTACT_FIELDS.preferredLocation] || null,
    budgetMin:         contact[CONTACT_FIELDS.budgetMin]         || null,
    budgetMax:         contact[CONTACT_FIELDS.budgetMax]         || null,
  };
}

/**
 * Fetches a contact by email including the stored password hash.
 * Only used internally by the auth route — never expose the hash to clients.
 */
export async function getContactForAuth(email) {
  if (!email) {
    throw new HttpError(400, "Email is required.");
  }

  const response = await dataverseRequest(CONTACT_ENTITY_SET, {
    query: {
      $select: `${CONTACT_FIELDS.id},${CONTACT_FIELDS.fullName},${CONTACT_FIELDS.email},${CONTACT_FIELDS.passHash}`,
      $filter: `${CONTACT_FIELDS.email} eq '${escapeODataString(email)}'`,
      $top: "1"
    }
  });

  const [contact] = extractCollection(response);
  if (!contact) return null;

  return {
    id: contact[CONTACT_FIELDS.id],
    fullName: contact[CONTACT_FIELDS.fullName],
    email: contact[CONTACT_FIELDS.email],
    passHash: contact[CONTACT_FIELDS.passHash] || null
  };
}

/**
 * Creates a new contact and stores the bcrypt hash in dyn_passhash.
 */
export async function createContactWithPassword(fullName, email, passHash) {
  await dataverseRequest(CONTACT_ENTITY_SET, {
    method: "POST",
    body: {
      [CONTACT_FIELDS.fullName]: fullName,
      [CONTACT_FIELDS.email]: email,
      [CONTACT_FIELDS.passHash]: passHash
    }
  });
}

/**
 * Fetches all contacts with id, fullName, email.
 */
export async function getAllContacts() {
  const response = await dataverseRequest(CONTACT_ENTITY_SET, {
    query: {
      $select: `${CONTACT_FIELDS.id},${CONTACT_FIELDS.fullName},${CONTACT_FIELDS.email},${CONTACT_FIELDS.mobile}`,
      $orderby: `${CONTACT_FIELDS.fullName} asc`
    }
  });
  return extractCollection(response).map((c) => ({
    id: c[CONTACT_FIELDS.id],
    fullName: c[CONTACT_FIELDS.fullName],
    email: c[CONTACT_FIELDS.email],
    mobile: c[CONTACT_FIELDS.mobile] || null
  }));
}

/**
 * Writes a new bcrypt hash to an existing contact record.
 */
export async function updateContactPassHash(contactId, passHash) {
  await dataverseRequest(`${CONTACT_ENTITY_SET}(${contactId})`, {
    method: "PATCH",
    body: { [CONTACT_FIELDS.passHash]: passHash }
  });
}
