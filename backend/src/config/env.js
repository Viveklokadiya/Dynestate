export const config = Object.freeze({
  port: Number(process.env.PORT || 3001),
  frontendOrigin: process.env.FRONTEND_ORIGIN,
  devUserEmail: process.env.DEV_USER_EMAIL,
  dataverse: {
    tenantId: process.env.DATAVERSE_TENANT_ID,
    clientId: process.env.DATAVERSE_CLIENT_ID,
    clientSecret: process.env.DATAVERSE_CLIENT_SECRET,
    resourceUrl: process.env.DATAVERSE_RESOURCE_URL
  }
});

export function assertDataverseConfig() {
  const missing = Object.entries(config.dataverse)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    throw new Error(
      `Missing Dataverse configuration values: ${missing.join(", ")}. ` +
        "Provide these through environment variables before calling the Dataverse Web API."
    );
  }
}
