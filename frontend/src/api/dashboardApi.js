import { httpRequest } from "./httpClient";

export async function fetchDashboard() {
  const response = await httpRequest("/dashboard");
  return response.data;
}
