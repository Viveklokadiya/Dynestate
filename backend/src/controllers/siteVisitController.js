import { asyncHandler } from "../utils/asyncHandler.js";
import { HttpError } from "../utils/httpError.js";
import { getContactByEmail } from "../services/dataverse/contactService.js";
import {
  cancelSiteVisitForContact,
  createSiteVisitForContact,
  getSiteVisitsForContact,
  rescheduleSiteVisitForContact
} from "../services/dataverse/siteVisitService.js";

function validateBookingPayload(body) {
  if (!body.propertyId || !body.preferredVisitDate || !body.preferredVisitTime) {
    throw new HttpError(400, "propertyId, preferredVisitDate and preferredVisitTime are required.");
  }
}

function validateReschedulePayload(body) {
  if (!body.preferredVisitDate || !body.preferredVisitTime) {
    throw new HttpError(400, "preferredVisitDate and preferredVisitTime are required.");
  }
}

export const listMySiteVisits = asyncHandler(async (req, res) => {
  // The customer identity comes from req.user.email. The frontend never sends a contact id.
  // We resolve that email to the Dataverse contact record and use the contact id for every
  // read operation so customers cannot enumerate or fetch other customers' site visits.
  const contact = await getContactByEmail(req.user.email);
  const visits = await getSiteVisitsForContact(contact.id);

  res.json({
    data: visits,
    meta: {
      count: visits.length,
      contact
    }
  });
});

export const createMySiteVisit = asyncHandler(async (req, res) => {
  validateBookingPayload(req.body);

  const contactId = req.body.clientContactId
    ? req.body.clientContactId
    : (await getContactByEmail(req.user.email)).id;

  const createdVisit = await createSiteVisitForContact(contactId, req.body);

  res.status(201).json({
    data: createdVisit,
    meta: { contactId }
  });
});

export const cancelMySiteVisit = asyncHandler(async (req, res) => {
  const contact = await getContactByEmail(req.user.email);
  const updatedVisit = await cancelSiteVisitForContact(req.params.id, contact.id);

  res.json({
    data: updatedVisit
  });
});

export const rescheduleMySiteVisit = asyncHandler(async (req, res) => {
  validateReschedulePayload(req.body);

  const contact = await getContactByEmail(req.user.email);
  const updatedVisit = await rescheduleSiteVisitForContact(req.params.id, contact.id, req.body);

  res.json({
    data: updatedVisit
  });
});
