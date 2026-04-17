import { httpRequest } from "./httpClient";

export async function fetchContacts() {
  const response = await httpRequest("/contacts");
  return response.data;
}
