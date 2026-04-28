# API Reference

Base URL in local development: `http://localhost:3001/api`

Unless noted otherwise, error responses follow this shape:

```json
{
  "error": {
    "message": "Readable error message",
    "details": null
  }
}
```

## Authentication and headers

Protected routes require a resolved user email.

The backend can get that email from one of these sources:

- `req.user.email` injected by upstream middleware
- `x-user-email` header
- `DEV_USER_EMAIL` in the backend environment

In the current frontend implementation, protected requests send `x-user-email` from `localStorage`.

## Health

### `GET /health`

Returns a basic liveness response.

Response:

```json
{
  "status": "ok"
}
```

## Auth

### `POST /auth/login`

Authenticate an existing Dataverse contact.

Request body:

```json
{
  "email": "customer@example.com",
  "password": "MySecret123"
}
```

Success response:

```json
{
  "email": "customer@example.com",
  "fullName": "Jane Smith"
}
```

Notes:

- Returns `401` for both unknown contacts and invalid passwords.
- Password hashes are read from the custom contact field `dyn_passhash`.

### `POST /auth/register`

Create a new Dataverse contact with a bcrypt password hash.

Request body:

```json
{
  "fullName": "Jane Smith",
  "email": "customer@example.com",
  "password": "MySecret123"
}
```

Success response:

```json
{
  "message": "Account created successfully. You can now log in."
}
```

Notes:

- Password must be at least 8 characters.
- Returns `409` when a contact with the email already exists.

## Properties

### `GET /properties`

List public properties.

Supported query parameters:

- `search`
- `propertyType`
- `listingType`
- `location`
- `minPrice`
- `maxPrice`

Success response:

```json
{
  "data": [
    {
      "id": "guid",
      "name": "Harbor View Residences",
      "propertyType": "Apartment",
      "listingType": "Sale",
      "price": 45000000,
      "isRent": false,
      "status": "Available",
      "area": "2200 sq ft",
      "location": "Ahmedabad",
      "assignedAgentId": "guid",
      "assignedAgentName": "Priya Mehta"
    }
  ],
  "meta": {
    "count": 1
  }
}
```

Notes:

- Dataverse filtering enforces `statecode eq 0` and available status.
- Some text filters are applied in Node.js after the Dataverse response is mapped.

### `GET /properties/:id`

Fetch a single property by id.

Success response:

```json
{
  "data": {
    "id": "guid",
    "name": "Harbor View Residences"
  }
}
```

## Site visits

All site visit routes are protected.

### `GET /my-site-visits`

List site visits for the resolved contact.

Success response:

```json
{
  "data": [
    {
      "id": "guid",
      "propertyId": "guid",
      "propertyName": "Harbor View Residences",
      "visitDateTime": "2026-04-29T11:00:00.000Z",
      "assignedAgentId": "guid",
      "assignedAgentName": "Priya Mehta",
      "status": "Confirmed",
      "remarks": "Client requested a later morning slot.",
      "category": "upcoming",
      "canCancel": true,
      "canReschedule": true
    }
  ],
  "meta": {
    "count": 1,
    "contact": {
      "id": "guid",
      "fullName": "Jane Smith",
      "email": "customer@example.com"
    }
  }
}
```

### `POST /my-site-visits`

Create a site visit request for the current customer.

Request body:

```json
{
  "propertyId": "guid",
  "preferredVisitDate": "2026-04-29",
  "preferredVisitTime": "11:00",
  "remarks": "Please confirm parking access."
}
```

Success response:

```json
{
  "data": {
    "id": "guid",
    "status": "Planned"
  },
  "meta": {
    "contactId": "guid"
  }
}
```

Notes:

- `propertyId`, `preferredVisitDate`, and `preferredVisitTime` are required.
- The backend supports an optional `clientContactId`, but the intended UI flow does not send it.
- If the chosen property has an assigned agent, the site visit is bound to that Dataverse user.

### `PATCH /my-site-visits/:id/reschedule`

Reschedule an upcoming visit.

Request body:

```json
{
  "preferredVisitDate": "2026-05-02",
  "preferredVisitTime": "10:30",
  "remarks": "Need a morning slot instead."
}
```

Success response:

```json
{
  "data": {
    "id": "guid",
    "visitDateTime": "2026-05-02T10:30:00.000Z"
  }
}
```

### `PATCH /my-site-visits/:id/cancel`

Cancel an upcoming visit.

Current behavior:

- The route exists.
- Ownership checks are enforced.
- The handler currently returns `501` until the cancelled Dataverse status option value is verified.

## Profile

### `GET /profile`

Fetch the current customer's Dataverse contact profile.

Success response:

```json
{
  "id": "guid",
  "fullName": "Jane Smith",
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "customer@example.com",
  "mobile": "+91 99999 99999",
  "clientType": "Buyer",
  "preferredLocation": "Ahmedabad",
  "budgetMin": 15000000,
  "budgetMax": 30000000
}
```

Note:

- This route returns the profile object directly, not wrapped in `{ data }`.

## Dashboard

### `GET /dashboard`

Return a small summary object for the current customer.

Success response:

```json
{
  "data": {
    "upcomingVisitsCount": 2,
    "nextVisitLabel": "Tue, Apr 29",
    "activeDealsCount": 0,
    "totalPaidInvoices": 0
  }
}
```

Note:

- The current frontend dashboard page does not depend on this route and instead aggregates from other endpoints.

## Contacts

### `GET /contacts`

Return all contacts.

Success response:

```json
{
  "data": [
    {
      "id": "guid",
      "fullName": "Jane Smith",
      "email": "customer@example.com",
      "mobile": "+91 99999 99999"
    }
  ]
}
```

Note:

- This route is protected but is not currently used by the main customer UI.

## Invoices and deals

### `GET /invoices`

Return invoice-shaped data derived from `dyn_deal` records for the current contact.

Success response:

```json
{
  "data": {
    "summary": {
      "totalOutstanding": 1500000,
      "totalPaidYTD": 0,
      "pendingApproval": 1500000,
      "overdueAmount": 0
    },
    "invoices": [
      {
        "id": "guid",
        "dealId": "guid",
        "invoiceNumber": "INV-ABCD1234",
        "dealName": "Deal 1",
        "propertyName": "Harbor View Residences",
        "amount": 1500000,
        "status": "pending",
        "statusLabel": "Pending",
        "issueDate": "2026-04-17T00:00:00Z",
        "dueDate": "2026-04-17T00:00:00Z",
        "paidDate": null,
        "description": "Invoice generated for Deal 1."
      }
    ],
    "total": 1
  },
  "meta": {
    "source": "dyn_deal",
    "schemaAssumptions": {
      "entitySet": "dyn_deals"
    }
  }
}
```

### `GET /invoices/:dealId`

Return a printable invoice detail object derived from a single deal.

Success response includes:

- invoice metadata
- customer identity fields
- generated line items
- subtotal, taxes, and total
- printable notes

### `GET /deals`

Return the current stubbed deals payload.

Success response:

```json
{
  "data": {
    "activeDeals": [],
    "historicalDeals": [],
    "portfolioHealth": {
      "projectedRoi": null,
      "targetYieldPercent": 0
    }
  }
}
```

Note:

- This route is currently a placeholder and is not wired to Dataverse.

## Dataverse assumptions to verify

Before treating these endpoints as production-ready, verify the target Dataverse environment for:

- Entity set names: `contacts`, `dyn_properties`, `dyn_sitevisits`, `dyn_deals`
- Contact custom field `dyn_passhash`
- Property availability status option values
- Site visit planned, scheduled, confirmed, completed, and cancelled option values
- Navigation property names used for property, client, and assigned-agent bindings
- Deal field names used for amount, status, property lookup, and client lookup

For sample Dataverse Web API calls, see [docs/dataverse-query-examples.md](docs/dataverse-query-examples.md).