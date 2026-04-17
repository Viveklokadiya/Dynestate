# Dataverse query examples

These are example Web API calls that match the scaffold in this workspace. Replace any placeholder logical names with the verified metadata from your Dataverse environment.

## 1. List active and available properties

```http
GET /api/data/v9.2/dyn_properties?
  $select=dyn_propertyid,dyn_name,dyn_propertytype,dyn_listingtype,dyn_price,dyn_status,dyn_area,dyn_location,_dyn_assignedagent_value
  &$filter=statecode eq 0 and dyn_status eq 'Available'
  &$orderby=dyn_name asc
```

Notes:

- `dyn_properties` is the assumed entity set name and must be verified.
- If `dyn_status` is a choice column, switch the filter to the numeric option-set value.

## 2. Search and filter property listings

```http
GET /api/data/v9.2/dyn_properties?
  $select=dyn_propertyid,dyn_name,dyn_propertytype,dyn_listingtype,dyn_price,dyn_status,dyn_area,dyn_location,_dyn_assignedagent_value
  &$filter=statecode eq 0
    and dyn_status eq 'Available'
    and contains(dyn_location,'Downtown')
    and dyn_price ge 200000
    and dyn_price le 600000
```

## 3. Resolve logged-in customer to contact

```http
GET /api/data/v9.2/contacts?
  $select=contactid,fullname,emailaddress1
  &$filter=emailaddress1 eq 'customer@example.com'
  &$top=1
```

This is the key step that maps the logged-in identity to Dataverse. The backend resolves the email first, then uses that `contactid` for all site visit reads and writes.

## 4. Fetch current customer's site visits

```http
GET /api/data/v9.2/dyn_sitevisits?
  $select=dyn_sitevisitid,dyn_visitdatetime,dyn_status,dyn_remarks,_dyn_property_value,_dyn_client_value,_dyn_assignedagent_value
  &$filter=_dyn_client_value eq 00000000-0000-0000-0000-000000000000
  &$orderby=dyn_visitdatetime asc
```

Notes:

- The lookup annotations returned by Dataverse can provide formatted property and agent names.
- The backend converts the Dataverse payload into frontend-friendly JSON before returning it.

## 5. Create a site visit request

```http
POST /api/data/v9.2/dyn_sitevisits
Prefer: return=representation,odata.include-annotations="OData.Community.Display.V1.FormattedValue"
Content-Type: application/json

{
  "dyn_visitdatetime": "2026-04-25T09:30:00.000Z",
  "dyn_status": "Requested",
  "dyn_remarks": "Please confirm parking access.",
  "dyn_Property@odata.bind": "/dyn_properties(00000000-0000-0000-0000-000000000111)",
  "dyn_Client@odata.bind": "/contacts(00000000-0000-0000-0000-000000000222)",
  "dyn_AssignedAgent@odata.bind": "/systemusers(00000000-0000-0000-0000-000000000333)"
}
```

Notes:

- Navigation property names such as `dyn_Property`, `dyn_Client`, and `dyn_AssignedAgent` must be verified.
- The assigned agent is copied from the selected property when present.

## 6. Cancel a site visit

```http
PATCH /api/data/v9.2/dyn_sitevisits(00000000-0000-0000-0000-000000000444)
Content-Type: application/json

{
  "dyn_status": "Cancelled"
}
```

## 7. Reschedule a site visit

```http
PATCH /api/data/v9.2/dyn_sitevisits(00000000-0000-0000-0000-000000000444)
Content-Type: application/json

{
  "dyn_visitdatetime": "2026-04-29T11:00:00.000Z",
  "dyn_remarks": "Client requested a later morning slot."
}
```

## 8. Frontend-friendly JSON shape returned by the backend

```json
{
  "data": [
    {
      "id": "00000000-0000-0000-0000-000000000444",
      "propertyId": "00000000-0000-0000-0000-000000000111",
      "propertyName": "Harbor View Residences",
      "visitDateTime": "2026-04-29T11:00:00.000Z",
      "assignedAgentId": "00000000-0000-0000-0000-000000000333",
      "assignedAgentName": "Priya Mehta",
      "status": "Confirmed",
      "remarks": "Client requested a later morning slot.",
      "category": "upcoming",
      "canCancel": true,
      "canReschedule": true
    }
  ]
}
```
