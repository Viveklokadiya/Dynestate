# Architecture and Development Guide

## Overview

Dyna Estate is structured as a small monorepo with a browser-based customer portal in `frontend/` and an API server in `backend/`.

The frontend is responsible for:

- Routing and page composition
- Loading and caching API data with TanStack Query
- Holding the current customer email and display name in `localStorage`
- Rendering booking, profile, invoice, and property experiences

The backend is responsible for:

- CORS and JSON request handling
- Resolving user context from `req.user.email`, `x-user-email`, or `DEV_USER_EMAIL`
- Translating frontend-friendly requests into Dataverse Web API calls
- Applying contact-based scoping for protected data
- Returning normalized JSON to the frontend

## High-level request flow

### Public property browsing

1. The frontend calls `/api/properties` or `/api/properties/:id`.
2. The backend queries the Dataverse property entity set.
3. The response is mapped into a simpler property object consumed by the UI.

### Protected customer flows

1. The frontend includes `x-user-email` when `portalUserEmail` exists in `localStorage`.
2. `attachUserContext` sets `req.user.email` from the request header or `DEV_USER_EMAIL`.
3. `requireUserContext` rejects the request with `401` if the email is still missing.
4. Services resolve that email to a Dataverse contact record.
5. Dataverse queries are filtered by the resolved contact id.

This pattern is used by profile, site visit, invoice, deal, dashboard, and contacts-related routes.

## Frontend structure

### Core runtime

- Entry point: `frontend/src/main.jsx`
- Router: `frontend/src/App.jsx`
- Shell/navigation: `frontend/src/components/AppShell.jsx`
- HTTP client: `frontend/src/api/httpClient.js`

### Main pages

- `/login` - login form that writes the active email to `localStorage`
- `/register` - registration form that creates a Dataverse contact with password hash
- `/dashboard` - portal landing page with derived metrics and recent activity
- `/properties` - searchable property listing view
- `/properties/:id` - detailed property view with booking CTA
- `/site-visits` - list, cancel, or reschedule existing bookings
- `/site-visits/book` - direct booking form
- `/invoices` - invoice list derived from deal records
- `/invoices/:dealId` - printable and downloadable invoice detail view
- `/profile` - customer profile sourced from the Dataverse contact record

### Data access pattern

The frontend follows a consistent layering approach:

- `src/api/*.js` contains raw HTTP calls
- `src/hooks/*.js` wraps those calls with TanStack Query or mutations
- `src/pages/*.jsx` orchestrates page-level state and rendering
- `src/components/*.jsx` handles reusable UI pieces

The HTTP client defaults to `http://localhost:3001/api` and switches to `VITE_API_BASE_URL` when provided.

In local development, Vite also proxies `/api` to `http://localhost:3001`.

## Backend structure

### Core runtime

- App setup: `backend/src/app.js`
- Server bootstrap: `backend/src/server.js`
- Environment config: `backend/src/config/env.js`
- Error serialization: `backend/src/middleware/errorHandler.js`

### Middleware

- `attachUserContext.js` resolves the active user email
- `requireUserContext.js` protects routes that need a customer identity
- `errorHandler.js` returns errors as:

```json
{
  "error": {
    "message": "Readable error message",
    "details": null
  }
}
```

### Route groups

- `auth.js` - register and login
- `properties.js` - public property read endpoints
- `siteVisits.js` - customer-scoped site visit operations
- `profile.js` - current contact profile
- `invoices.js` - invoice-shaped responses derived from deals
- `deals.js` - currently a stubbed deal summary endpoint
- `dashboard.js` - summary route for customer stats
- `contacts.js` - contact listing endpoint

### Service layer

Dataverse-specific logic lives in `backend/src/services/dataverse/`.

Key service responsibilities:

- `dataverseClient.js` handles authenticated Dataverse requests
- `contactService.js` resolves contacts and manages password hashes
- `propertyService.js` fetches and maps property data
- `siteVisitService.js` fetches, creates, and reschedules site visits
- `dealService.js` maps deal records into invoice-like responses
- `tokenService.js` acquires access tokens for Dataverse

## Authentication model

The current auth implementation is intentionally lightweight:

- Registration writes a new contact with `fullname`, `emailaddress1`, and `dyn_passhash`
- Login fetches the contact and compares the provided password with bcrypt
- The frontend does not store a JWT, cookie, or session token
- Protected API access depends on the stored customer email being sent as `x-user-email`

That makes local development easy, but it also means a real production deployment should replace or wrap this flow with proper identity enforcement.

## Dataverse model assumptions

The code assumes the following entity sets exist:

- `contacts`
- `dyn_properties`
- `dyn_sitevisits`
- `dyn_deals`

Important custom columns include:

- Contact: `dyn_passhash`, `dyn_clienttype`, `dyn_preferredlocation`, `dyn_budgetmin`, `dyn_budgetmax`
- Property: `dyn_name`, `dyn_propertytype`, `dyn_listingtype`, `dyn_price`, `dyn_rentamount`, `dyn_status`, `dyn_area`, `dyn_location`
- Site visit: `dyn_visitdate`, `dyn_status`, `dyn_remarks`, `_dyn_propertyid_value`, `_dyn_clientid_value`, `_dyn_agentid_value`
- Deal: `dyn_dealid`, `dyn_name`, `dyn_dealvalue`, `dyn_dealstatus`, `_dyn_property_value`, `_dyn_client_value`

These assumptions should be validated against the target environment before production rollout.

## Local development workflow

### Install

Run from the repository root:

```bash
npm install
```

### Configure

Create `.env` at the repository root using `.env.example`.

At minimum, supply:

- `DATAVERSE_TENANT_ID`
- `DATAVERSE_CLIENT_ID`
- `DATAVERSE_CLIENT_SECRET`
- `DATAVERSE_RESOURCE_URL`

Recommended local values:

- `FRONTEND_ORIGIN=http://localhost:5173`
- `DEV_USER_EMAIL=<known Dataverse contact email>`

### Run

Use two terminals from the repository root:

```bash
npm run dev:backend
npm run dev:frontend
```

### Seed or inspect data

Useful backend scripts:

- `probeDataverse.mjs` for metadata and sample data inspection
- `set-password.js` to enable login for an existing contact
- `seed-passwords.js` to bulk seed demo passwords

## Development notes and caveats

- The dashboard page currently computes most visible metrics client-side using multiple API calls rather than consuming `/api/dashboard`.
- `GET /api/deals` is currently a stub response and is not the source used by the invoice screens.
- `POST /api/my-site-visits` accepts an optional `clientContactId` field and otherwise falls back to the authenticated contact. The intended customer flow is to rely on the authenticated user, not to pass a contact id from the client.
- `PATCH /api/my-site-visits/:id/cancel` currently returns `501` until the correct cancelled status option value is confirmed in Dataverse.
- Invoice detail pages support printing and PDF export directly in the browser.
- There is no backend test suite or OpenAPI spec in the current repository.
