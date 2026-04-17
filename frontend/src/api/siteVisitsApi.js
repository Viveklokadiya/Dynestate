import { httpRequest } from "./httpClient";

export async function fetchMySiteVisits() {
  const response = await httpRequest("/my-site-visits");
  return response.data;
}

export async function createSiteVisit(payload) {
  const response = await httpRequest("/my-site-visits", {
    method: "POST",
    body: payload
  });

  return response.data;
}

export async function cancelSiteVisit(siteVisitId) {
  const response = await httpRequest(`/my-site-visits/${siteVisitId}/cancel`, {
    method: "PATCH"
  });

  return response.data;
}

export async function rescheduleSiteVisit(siteVisitId, payload) {
  const response = await httpRequest(`/my-site-visits/${siteVisitId}/reschedule`, {
    method: "PATCH",
    body: payload
  });

  return response.data;
}
