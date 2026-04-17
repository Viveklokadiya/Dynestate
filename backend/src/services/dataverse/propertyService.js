import { HttpError } from "../../utils/httpError.js";
import { escapeODataString, normalizeGuid } from "../../utils/odata.js";
import { dataverseRequest, extractCollection } from "./dataverseClient.js";

const PROPERTY_ENTITY_SET = "dyn_properties";
const PROPERTY_FIELDS = Object.freeze({
  id: "dyn_propertyid",
  name: "dyn_name",
  type: "dyn_propertytype",
  listingType: "dyn_listingtype",
  price: "dyn_price",
  rentAmount: "dyn_rentamount",
  status: "dyn_status",
  area: "dyn_area",
  location: "dyn_location",
  assignedAgentLookup: "_dyn_assignedagent_value"
});

const PROPERTY_STATUS_VALUES = Object.freeze({
  available: 1
});

function getFormattedValue(record, logicalName) {
  return record[`${logicalName}@OData.Community.Display.V1.FormattedValue`] ?? record[logicalName] ?? null;
}

function mapProperty(record) {
  const listingType = getFormattedValue(record, PROPERTY_FIELDS.listingType);
  const isRent = String(listingType || "").toLowerCase().includes("rent");
  const price = isRent
    ? Number(record[PROPERTY_FIELDS.rentAmount] || 0)
    : Number(record[PROPERTY_FIELDS.price] || 0);

  return {
    id: record[PROPERTY_FIELDS.id],
    name: record[PROPERTY_FIELDS.name],
    propertyType: getFormattedValue(record, PROPERTY_FIELDS.type),
    listingType,
    price,
    isRent,
    status: getFormattedValue(record, PROPERTY_FIELDS.status),
    area: record[PROPERTY_FIELDS.area],
    location: record[PROPERTY_FIELDS.location],
    assignedAgentId: record[PROPERTY_FIELDS.assignedAgentLookup] || null,
    assignedAgentName: getFormattedValue(record, PROPERTY_FIELDS.assignedAgentLookup)
  };
}

function buildPropertyFilter(filters) {
  const clauses = [
    "statecode eq 0",
    `${PROPERTY_FIELDS.status} eq ${PROPERTY_STATUS_VALUES.available}`
  ];

  if (filters.minPrice) {
    clauses.push(`${PROPERTY_FIELDS.price} ge ${Number(filters.minPrice)}`);
  }

  if (filters.maxPrice) {
    clauses.push(`${PROPERTY_FIELDS.price} le ${Number(filters.maxPrice)}`);
  }

  return clauses.join(" and ");
}

function includesText(value, searchText) {
  return String(value || "").toLowerCase().includes(String(searchText || "").toLowerCase());
}

function applyPropertyFilters(properties, filters) {
  return properties.filter((property) => {
    if (filters.search && !(includesText(property.name, filters.search) || includesText(property.location, filters.search))) {
      return false;
    }

    if (filters.propertyType && !includesText(property.propertyType, filters.propertyType)) {
      return false;
    }

    if (filters.listingType && !includesText(property.listingType, filters.listingType)) {
      return false;
    }

    if (filters.location && !includesText(property.location, filters.location)) {
      return false;
    }

    if (filters.minPrice && Number(property.price || 0) < Number(filters.minPrice)) {
      return false;
    }

    if (filters.maxPrice && Number(property.price || 0) > Number(filters.maxPrice)) {
      return false;
    }

    return true;
  });
}

export async function getProperties(filters = {}) {
  const response = await dataverseRequest(PROPERTY_ENTITY_SET, {
    query: {
      $select: Object.values(PROPERTY_FIELDS).join(","),
      $filter: buildPropertyFilter(filters),
      $orderby: `${PROPERTY_FIELDS.name} asc`
    }
  });

  return applyPropertyFilters(extractCollection(response).map(mapProperty), filters);
}

export async function getPropertyById(propertyId) {
  const normalizedId = normalizeGuid(propertyId);

  if (!normalizedId) {
    throw new HttpError(400, "Property id is required.");
  }

  const response = await dataverseRequest(`${PROPERTY_ENTITY_SET}(${normalizedId})`, {
    query: {
      $select: Object.values(PROPERTY_FIELDS).join(",")
    }
  });

  return mapProperty(response);
}
