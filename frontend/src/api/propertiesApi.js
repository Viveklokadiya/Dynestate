import { httpRequest } from "./httpClient";

export async function fetchProperties(filters) {
  const response = await httpRequest("/properties", {
    query: filters
  });

  return response.data;
}

export async function fetchProperty(propertyId) {
  const response = await httpRequest(`/properties/${propertyId}`);
  return response.data;
}
