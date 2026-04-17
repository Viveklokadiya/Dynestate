export function escapeODataString(value) {
  return String(value).replace(/'/g, "''");
}

export function normalizeGuid(value) {
  return String(value || "").replace(/[{}]/g, "").trim();
}

export function toDataverseDateTime(date, time) {
  const parsedDate = new Date(`${date}T${time}:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Invalid visit date/time supplied.");
  }

  return parsedDate.toISOString();
}
