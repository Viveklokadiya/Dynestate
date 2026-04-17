import { config, assertDataverseConfig } from "../../config/env.js";

let cachedToken;

export async function getDataverseAccessToken() {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.accessToken;
  }

  assertDataverseConfig();

  const tokenEndpoint = `https://login.microsoftonline.com/${config.dataverse.tenantId}/oauth2/v2.0/token`;
  const body = new URLSearchParams({
    client_id: config.dataverse.clientId,
    client_secret: config.dataverse.clientSecret,
    grant_type: "client_credentials",
    scope: `${config.dataverse.resourceUrl}/.default`
  });

  const response = await fetch(tokenEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error_description || "Failed to obtain Dataverse access token.");
  }

  cachedToken = {
    accessToken: payload.access_token,
    expiresAt: Date.now() + Number(payload.expires_in || 3600) * 1000
  };

  return cachedToken.accessToken;
}
