import { HttpError } from "../../utils/httpError.js";
import { normalizeGuid, toDataverseDateTime } from "../../utils/odata.js";
import { getPropertyById } from "./propertyService.js";
import { dataverseRequest, extractCollection } from "./dataverseClient.js";

const PROPERTY_ENTITY_SET = "dyn_properties";
const SITE_VISIT_ENTITY_SET = "dyn_sitevisits";
const SITE_VISIT_FIELDS = Object.freeze({
  id: "dyn_sitevisitid",
  visitDateTime: "dyn_visitdate",
  status: "dyn_status",
  remarks: "dyn_remarks",
  propertyLookup: "_dyn_propertyid_value",
  clientLookup: "_dyn_clientid_value",
  assignedAgentLookup: "_dyn_agentid_value"
});

const SITE_VISIT_NAVIGATION = Object.freeze({
  property: "dyn_propertyid",
  client: "dyn_clientid",
  assignedAgent: "dyn_agentid"
});

const SITE_VISIT_STATUS_VALUES = Object.freeze({
  planned: 1,
  scheduled: 4
});

function getFormattedValue(record, logicalName) {
  return record[`${logicalName}@OData.Community.Display.V1.FormattedValue`] ?? record[logicalName] ?? null;
}

function classifyVisit(statusLabel, visitDateTime) {
  const normalizedStatus = String(statusLabel || "").toLowerCase();
  const visitDate = new Date(visitDateTime);

  if (normalizedStatus.includes("cancel")) {
    return "cancelled";
  }

  if (normalizedStatus.includes("complete") || visitDate < new Date()) {
    return "completed";
  }

  return "upcoming";
}

function mapSiteVisit(record) {
  const status = getFormattedValue(record, SITE_VISIT_FIELDS.status);
  const category = classifyVisit(status, record[SITE_VISIT_FIELDS.visitDateTime]);
  const canManage = category === "upcoming";

  return {
    id: record[SITE_VISIT_FIELDS.id],
    propertyId: record[SITE_VISIT_FIELDS.propertyLookup],
    propertyName: getFormattedValue(record, SITE_VISIT_FIELDS.propertyLookup),
    visitDateTime: record[SITE_VISIT_FIELDS.visitDateTime],
    assignedAgentId: record[SITE_VISIT_FIELDS.assignedAgentLookup] || null,
    assignedAgentName: getFormattedValue(record, SITE_VISIT_FIELDS.assignedAgentLookup),
    status,
    remarks: record[SITE_VISIT_FIELDS.remarks] || "",
    category,
    canCancel: canManage,
    canReschedule: canManage
  };
}

async function getOwnedVisitOrThrow(siteVisitId, contactId) {
  const normalizedVisitId = normalizeGuid(siteVisitId);
  const normalizedContactId = normalizeGuid(contactId);
  const response = await dataverseRequest(SITE_VISIT_ENTITY_SET, {
    query: {
      $select: Object.values(SITE_VISIT_FIELDS).join(","),
      $filter: `${SITE_VISIT_FIELDS.id} eq ${normalizedVisitId} and ${SITE_VISIT_FIELDS.clientLookup} eq ${normalizedContactId}`,
      $top: "1"
    }
  });

  const [visit] = extractCollection(response);

  if (!visit) {
    throw new HttpError(404, "Site visit not found for the current customer.");
  }

  return mapSiteVisit(visit);
}

export async function getSiteVisitsForContact(contactId) {
  const normalizedContactId = normalizeGuid(contactId);
  const response = await dataverseRequest(SITE_VISIT_ENTITY_SET, {
    query: {
      $select: Object.values(SITE_VISIT_FIELDS).join(","),
      // Contact filtering is enforced here so customers only see their own visits.
      $filter: `${SITE_VISIT_FIELDS.clientLookup} eq ${normalizedContactId}`,
      $orderby: `${SITE_VISIT_FIELDS.visitDateTime} asc`
    }
  });

  return extractCollection(response).map(mapSiteVisit);
}

export async function createSiteVisitForContact(contactId, payload) {
  const property = await getPropertyById(payload.propertyId);
  const visitDateTime = toDataverseDateTime(payload.preferredVisitDate, payload.preferredVisitTime);
  const normalizedContactId = normalizeGuid(contactId);

  const requestBody = {
    [SITE_VISIT_FIELDS.visitDateTime]: visitDateTime,
    [SITE_VISIT_FIELDS.status]: SITE_VISIT_STATUS_VALUES.planned,
    [SITE_VISIT_FIELDS.remarks]: payload.remarks || null,
    [`${SITE_VISIT_NAVIGATION.property}@odata.bind`]: `/${PROPERTY_ENTITY_SET}(${normalizeGuid(property.id)})`,
    [`${SITE_VISIT_NAVIGATION.client}@odata.bind`]: `/contacts(${normalizedContactId})`
  };

  if (property.assignedAgentId) {
    requestBody[`${SITE_VISIT_NAVIGATION.assignedAgent}@odata.bind`] = `/systemusers(${normalizeGuid(property.assignedAgentId)})`;
  }

  const createdVisit = await dataverseRequest(SITE_VISIT_ENTITY_SET, {
    method: "POST",
    headers: {
      Prefer: 'return=representation,odata.include-annotations="OData.Community.Display.V1.FormattedValue"'
    },
    body: requestBody
  });

  return mapSiteVisit(createdVisit);
}

export async function cancelSiteVisitForContact(siteVisitId, contactId) {
  const visit = await getOwnedVisitOrThrow(siteVisitId, contactId);

  if (!visit.canCancel) {
    throw new HttpError(400, "This site visit can no longer be cancelled.");
  }

  throw new HttpError(
    501,
    "Site visit cancellation status mapping has not been verified yet for this environment. Verify the dyn_status option value for Cancelled before enabling this action."
  );
}

export async function rescheduleSiteVisitForContact(siteVisitId, contactId, payload) {
  const visit = await getOwnedVisitOrThrow(siteVisitId, contactId);

  if (!visit.canReschedule) {
    throw new HttpError(400, "This site visit can no longer be rescheduled.");
  }

  await dataverseRequest(`${SITE_VISIT_ENTITY_SET}(${normalizeGuid(siteVisitId)})`, {
    method: "PATCH",
    body: {
      [SITE_VISIT_FIELDS.visitDateTime]: toDataverseDateTime(payload.preferredVisitDate, payload.preferredVisitTime),
      [SITE_VISIT_FIELDS.remarks]: payload.remarks || visit.remarks || null
    }
  });

  return getOwnedVisitOrThrow(siteVisitId, contactId);
}
