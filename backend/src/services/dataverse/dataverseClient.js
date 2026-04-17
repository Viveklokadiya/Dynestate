import { config } from "../../config/env.js";
import { HttpError } from "../../utils/httpError.js";
import { getDataverseAccessToken } from "./tokenService.js";

function buildDataverseUrl(path, query = {}) {
  const sanitizedPath = String(path || "").replace(/^\//, "");
  const url = new URL(`/api/data/v9.2/${sanitizedPath}`, config.dataverse.resourceUrl);

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  return url;
}

export async function dataverseRequest(path, options = {}) {
  const { method = "GET", query, body, headers = {} } = options;
  const accessToken = await getDataverseAccessToken();
  const url = buildDataverseUrl(path, query);
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      "OData-Version": "4.0",
      "OData-MaxVersion": "4.0",
      Prefer: 'odata.include-annotations="OData.Community.Display.V1.FormattedValue"',
      ...headers
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (response.status === 204) {
    return null;
  }

  const rawBody = await response.text();
  const payload = rawBody ? JSON.parse(rawBody) : null;

  if (!response.ok) {
    throw new HttpError(response.status, payload?.error?.message || "Dataverse request failed.", payload);
  }

  return payload;
}

export function extractCollection(payload) {
  return payload?.value || [];
}
