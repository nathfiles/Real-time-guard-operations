# NCR Security API Draft

Base URL: `/api`

## Health

`GET /health`

Returns service status and server timestamp.

## Dashboard

`GET /dashboard`

Returns dashboard metrics, active seed assignments, guards, alerts, and webhook events. This is the current dashboard hydration endpoint and can later be replaced with Prisma-backed aggregation.

## Guards

`GET /guards`

Returns guard records.

`POST /guards`

Creates a guard.

```json
{
  "name": "Amit Sharma",
  "phone": "+91 98765 43210",
  "address": "Noida",
  "emergencyContact": "+91 98111 33445",
  "assignedLocations": ["Noida Sector 62"]
}
```

## Assignments

`GET /assignments`

Returns assignment records.

`POST /assignments`

Creates a job or shift assignment.

```json
{
  "title": "Night Patrol",
  "location": "Noida Sector 62",
  "supervisor": "Meera Singh",
  "startTime": "20:00",
  "endTime": "08:00",
  "guards": ["grd-101"]
}
```

## Webhooks

`POST /webhooks/{source}`

Accepts signed external events from systems such as biometric attendance, GPS tracking, HR tools, and alert systems.

Required header:

`x-ncr-signature: sha256=<hmac_sha256_hex>`

The signature is computed from the raw JSON payload with `WEBHOOK_SIGNING_SECRET`.

Example payload:

```json
{
  "type": "guard.checked_in",
  "guardId": "grd-101",
  "occurredAt": "2026-05-17T08:02:00.000Z"
}
```
