import { HttpError } from "../../utils/httpError.js";
import { normalizeGuid } from "../../utils/odata.js";
import { dataverseRequest, extractCollection } from "./dataverseClient.js";

const DEAL_ENTITY_SET = "dyn_deals";
const DEAL_FIELDS = Object.freeze({
  id: "dyn_dealid",
  name: "dyn_name",
  amount: "dyn_dealvalue",
  status: "dyn_dealstatus",
  createdOn: "createdon",
  invoiceNumber: "dyn_deal",
  propertyLookup: "_dyn_property_value",
  clientLookup: "_dyn_client_value"
});

function getFormattedValue(record, logicalName) {
  return record[`${logicalName}@OData.Community.Display.V1.FormattedValue`] ?? record[logicalName] ?? null;
}

function normalizeCurrency(value) {
  const amount = Number(value ?? 0);
  return Number.isFinite(amount) ? amount : 0;
}

function classifyInvoiceStatus(record) {
  const statusLabel = String(getFormattedValue(record, DEAL_FIELDS.status) || "").toLowerCase();
  const paidDate = null;
  const dueDate = null;

  if (paidDate || statusLabel.includes("paid") || statusLabel.includes("settled")) {
    return "paid";
  }

  if (dueDate) {
    const dueAt = new Date(dueDate);
    if (!Number.isNaN(dueAt.getTime()) && dueAt < new Date()) {
      return "overdue";
    }
  }

  if (statusLabel.includes("pending") || statusLabel.includes("approval")) {
    return "pending";
  }

  return "outstanding";
}

function buildInvoiceNumber(record) {
  const explicitInvoiceNumber = record[DEAL_FIELDS.invoiceNumber];
  if (explicitInvoiceNumber) {
    return explicitInvoiceNumber;
  }

  const dealId = String(record[DEAL_FIELDS.id] || "").replace(/-/g, "").toUpperCase();
  return `INV-${dealId.slice(0, 8) || "PENDING"}`;
}

function mapDealToInvoice(record) {
  const amount = normalizeCurrency(record[DEAL_FIELDS.amount]);
  const status = classifyInvoiceStatus(record);
  const issueDate = record[DEAL_FIELDS.createdOn] || null;
  const dueDate = issueDate;

  return {
    id: record[DEAL_FIELDS.id],
    dealId: record[DEAL_FIELDS.id],
    invoiceNumber: buildInvoiceNumber(record),
    dealName: record[DEAL_FIELDS.name] || "Untitled Deal",
    propertyName: getFormattedValue(record, DEAL_FIELDS.propertyLookup) || "Unassigned Property",
    amount,
    status,
    statusLabel: getFormattedValue(record, DEAL_FIELDS.status) || status,
    issueDate,
    dueDate,
    paidDate: null,
    description: `Invoice generated for ${record[DEAL_FIELDS.name] || "deal"}.`
  };
}

function buildSummary(invoices) {
  return invoices.reduce(
    (summary, invoice) => {
      if (invoice.status === "paid") {
        summary.totalPaidYTD += invoice.amount;
      } else {
        summary.totalOutstanding += invoice.amount;
      }

      if (invoice.status === "pending") {
        summary.pendingApproval += invoice.amount;
      }

      if (invoice.status === "overdue") {
        summary.overdueAmount += invoice.amount;
      }

      return summary;
    },
    {
      totalOutstanding: 0,
      totalPaidYTD: 0,
      pendingApproval: 0,
      overdueAmount: 0
    }
  );
}

async function queryDeals(filter, top = null) {
  const query = {
    $select: Object.values(DEAL_FIELDS).join(","),
    $filter: filter,
    $orderby: `${DEAL_FIELDS.createdOn} desc`
  };

  if (top) {
    query.$top = String(top);
  }

  const response = await dataverseRequest(DEAL_ENTITY_SET, { query });
  return extractCollection(response);
}

export async function getDealsForContact(contactId) {
  const normalizedContactId = normalizeGuid(contactId);
  const deals = await queryDeals(`${DEAL_FIELDS.clientLookup} eq ${normalizedContactId}`);
  const invoices = deals.map(mapDealToInvoice);

  return {
    summary: buildSummary(invoices),
    invoices,
    total: invoices.length
  };
}

export async function getInvoiceForContactDeal(contactId, dealId, customerEmail) {
  const normalizedContactId = normalizeGuid(contactId);
  const normalizedDealId = normalizeGuid(dealId);
  const deals = await queryDeals(
    `${DEAL_FIELDS.id} eq ${normalizedDealId} and ${DEAL_FIELDS.clientLookup} eq ${normalizedContactId}`,
    1
  );
  const [deal] = deals;

  if (!deal) {
    throw new HttpError(404, "Invoice not found for the current customer.");
  }

  const invoice = mapDealToInvoice(deal);

  return {
    ...invoice,
    customerEmail,
    customerId: normalizedContactId,
    lineItems: [
      {
        id: `${invoice.dealId}-primary`,
        description: invoice.description,
        quantity: 1,
        unitPrice: invoice.amount,
        total: invoice.amount
      }
    ],
    subtotal: invoice.amount,
    taxes: 0,
    total: invoice.amount,
    notes: "Print this invoice using your browser's Save as PDF destination for a portable copy."
  };
}

export function getDealSchemaAssumptions() {
  return {
    entitySet: DEAL_ENTITY_SET,
    fields: { ...DEAL_FIELDS }
  };
}
