# Dyna Estate Customer Portal

Customer-facing property portal built with a React frontend and a Node.js/Express backend backed by Microsoft Dataverse.

The project currently supports these customer journeys:

- Customer registration and login
- Property listing search and property detail pages
- Site visit booking and rescheduling
- Invoice listing and printable invoice detail views
- Profile view sourced from the Dataverse contact record
- Dashboard summary derived from the customer's current data

## Tech stack

- Frontend: Vite, React 18, React Router, TanStack Query, Tailwind CSS
- Backend: Express 4, native fetch, bcryptjs
- Data source: Microsoft Dataverse Web API
- Package management: npm workspaces

## Repository layout

```text
Dynestate/
  backend/                  Express API and Dataverse integration
  frontend/                 React customer portal
  docs/                     Supporting documentation
  Designs/                  Reference UI exports and design notes
  .env.example              Local environment template
  package.json              Workspace scripts
```

## Application overview

The frontend never calls Dataverse directly. All reads and writes flow through the backend API.

For protected routes, the backend resolves the active user email to a Dataverse `contact` record and then uses that contact id to scope downstream queries. That model is used for profile, site visit, invoice, deal, and dashboard-related data.

Properties are public in the current implementation and do not require user context.

## Current feature status

| Area | Status | Notes |
| --- | --- | --- |
| Authentication | Implemented | Registration creates a Dataverse contact and stores a bcrypt hash in `dyn_passhash`. Login validates against the same field. |
| Property listings | Implemented | Search, listing filters, detail view, and booking entry points are live. |
| Site visits | Implemented with one limitation | Listing, create, and reschedule are active. Cancel returns `501` until the Dataverse cancelled status option is verified. |
| Invoices | Implemented from deals | Invoice data is derived from `dyn_deal` records and exposed as invoice-shaped responses. |
| Profile | Implemented | Reads the current Dataverse contact record. |
| Dashboard | Implemented | Frontend derives metrics from properties, site visits, and invoices. Backend also exposes a lightweight `/api/dashboard` summary route. |
| Contacts endpoint | Backend only | `/api/contacts` exists for integration and admin-style lookups, but it is not surfaced in the current UI. |

## Quick start

### Prerequisites

- Node.js 20 or later
- npm 10 or later
- Access to a Dataverse environment with the required tables and fields

### Install dependencies

From the repository root:

```bash
npm install
```

### Configure environment variables

Create a root `.env` file from `.env.example` and provide Dataverse credentials:

```env
DATAVERSE_TENANT_ID=your-entra-tenant-id
DATAVERSE_CLIENT_ID=your-app-registration-client-id
DATAVERSE_CLIENT_SECRET=your-client-secret
DATAVERSE_RESOURCE_URL=https://yourorg.crm.dynamics.com
FRONTEND_ORIGIN=http://localhost:5173
DEV_USER_EMAIL=customer@example.com
```

Variable notes:

- `DATAVERSE_*` values are required for any backend route that talks to Dataverse.
- `FRONTEND_ORIGIN` is used by backend CORS configuration.
- `DEV_USER_EMAIL` is optional and is useful when testing protected routes without a real auth middleware layer.

### Run locally

Start the backend from the repository root:

```bash
npm run dev:backend
```

Start the frontend in a second terminal:

```bash
npm run dev:frontend
```

Then open `http://localhost:5173`.

### Build for production

```bash
npm run build
```

This currently builds the frontend bundle. The backend runs directly on Node.js and does not have a separate compile step.

## Authentication and user context

This project currently uses a lightweight client-driven auth model:

1. The login form posts email and password to `POST /api/auth/login`.
2. On success, the frontend stores `portalUserEmail` and `portalUserName` in `localStorage`.
3. Every API request includes `x-user-email` when that value exists in `localStorage`.
4. The backend middleware falls back to `DEV_USER_EMAIL` when the request does not already carry a user email.
5. Protected backend routes resolve that email to a Dataverse contact and scope queries to that contact.

This is suitable for local development and controlled demos. It is not a substitute for production-grade session or token-based authentication.

## Workspace scripts

### Root scripts

- `npm run dev:frontend` - start the Vite development server
- `npm run dev:backend` - start the backend with `--watch`
- `npm run build` - build the frontend workspace
- `npm run start` - run the backend in non-watch mode

### Backend scripts

From `backend/`:

- `npm run dev` - run `src/server.js` with Node watch mode
- `npm run start` - run `src/server.js` through nodemon

### Dataverse utility scripts

From `backend/`:

- `node --env-file=../.env scripts/probeDataverse.mjs entity <logicalName>` - inspect entity metadata
- `node --env-file=../.env scripts/probeDataverse.mjs attributes <logicalName>` - inspect entity fields
- `node --env-file=../.env scripts/probeDataverse.mjs sample <logicalName>` - fetch sample records
- `node --env-file=../.env scripts/set-password.js <email> <password>` - set a bcrypt password for an existing contact
- `node --env-file=../.env scripts/seed-passwords.js` - seed the default password for contacts

## Dataverse expectations

The codebase assumes these core Dataverse tables and fields exist:

- `contacts`
- `dyn_properties`
- `dyn_sitevisits`
- `dyn_deals`

Additional assumptions are documented in [docs/api-reference.md](docs/api-reference.md) and [docs/dataverse-query-examples.md](docs/dataverse-query-examples.md).

Before using the project against a new Dataverse environment, verify:

- Entity set names
- Lookup navigation property names used in `@odata.bind`
- Choice and status option values
- Custom field logical names such as `dyn_passhash`, `dyn_propertytype`, `dyn_listingtype`, `dyn_status`, and deal-related columns

## Known limitations

- Site visit cancellation is intentionally disabled until the cancelled status option value is confirmed for the target Dataverse environment.
- Invoice responses are synthesized from deal records and may need refinement once a dedicated invoice table or billing model is available.
- The frontend uses `localStorage` plus `x-user-email` for user context; production authentication still needs a real identity/session layer.
- Some backend endpoints return different response shapes by design today. For example, `/api/profile` returns the profile object directly, while most other routes wrap payloads in `{ data }`.

## Documentation index

- [docs/architecture-and-development.md](docs/architecture-and-development.md) - architecture, setup flow, and development notes
- [docs/api-reference.md](docs/api-reference.md) - route-by-route API summary and request contracts
- [docs/dataverse-query-examples.md](docs/dataverse-query-examples.md) - sample Dataverse Web API queries

