import { httpRequest } from "./httpClient";

export async function fetchProfile() {
  return httpRequest("/profile");
}
