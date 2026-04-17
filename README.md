# Dyna Estate Customer App

This workspace contains a customer-facing React frontend and a Node.js/Express backend for two modules only:

- Property Listings
- My Site Visits

The frontend never calls Dataverse directly. All data flows through the backend API, which resolves the logged-in user's email to a Dataverse contact record before reading or mutating site visits.

## Suggested folder structure

```text
Dynestate/
  backend/
    src/
      config/
      controllers/
      middleware/
      routes/
      services/dataverse/
      utils/
  frontend/
    src/
      api/
      components/
      hooks/
      pages/
      services/
      styles/
  docs/
    dataverse-query-examples.md
  package.json
```

## Backend endpoints

- `GET /api/properties`
- `GET /api/properties/:id`
- `GET /api/my-site-visits`
- `POST /api/my-site-visits`
- `PATCH /api/my-site-visits/:id/cancel`
- `PATCH /api/my-site-visits/:id/reschedule`

## Contact filtering model

1. Upstream authentication populates `req.user.email`.
2. The backend resolves that email to the Dataverse `contact` record.
3. The resulting `contactid` is used in every `dyn_sitevisit` query and write.
4. The frontend never sends a contact id, which prevents horizontal access by design.

The main implementation for this is in `backend/src/controllers/siteVisitController.js` and `backend/src/services/dataverse/siteVisitService.js`.

## Dataverse values that must be verified

The table logical names are aligned to your brief:

- `contact`
- `dyn_property`
- `dyn_sitevisit`

The following still need to be checked against Dataverse metadata before production use:

- Property entity set name, currently assumed as `dyn_properties`
- Site visit entity set name, currently assumed as `dyn_sitevisits`
- Property field logical names such as `dyn_name`, `dyn_propertytype`, `dyn_listingtype`, `dyn_price`
- Site visit field logical names such as `dyn_visitdatetime`, `dyn_status`, `dyn_remarks`
- Navigation property names used for `@odata.bind`
- Choice values for available, requested, cancelled, completed, and confirmed states

## Local setup

1. Run `npm install` from the workspace root.
2. Copy values into the root `.env` file. A placeholder template is also available in `.env.example`.
3. Start the backend with `npm run dev:backend`.
4. Start the frontend with `npm run dev:frontend`.
5. Configure your authentication middleware so `req.user.email` is present on backend requests.
6. Provide the following environment variables through your deployment/runtime configuration:
   - `DATAVERSE_TENANT_ID`
   - `DATAVERSE_CLIENT_ID`
   - `DATAVERSE_CLIENT_SECRET`
   - `DATAVERSE_RESOURCE_URL`
   - `FRONTEND_ORIGIN` optional, comma-separated if you want to restrict CORS
  - `DEV_USER_EMAIL` optional, for local development when no auth middleware is wired yet

For local development, the backend now accepts either of these user-context sources:

1. `req.user.email` from real auth middleware
2. `x-user-email` request header
3. `DEV_USER_EMAIL` from the root `.env` file as a fallback

Use `DEV_USER_EMAIL=vivek.lokadiya@dynaverse.in` locally if you want the portal to resolve that customer without wiring authentication yet.

## Notes

- The frontend uses React, React Router, and TanStack Query.
- The backend uses Express and native `fetch` for Dataverse Web API calls.
- This scaffold intentionally excludes deals, invoices, and payments.
