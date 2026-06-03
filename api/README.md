# SameBeat API

This package is an API that exposes functionality for SameBeat. It is isolated to allow anyone else to use SameBeat's functionality outside the core WebApp.

It is a Hono server that uses:
- zod for validation and OpenAPI spec generation
- Scalar for visually impressive and helpful API docs

### Endpoints

| Path          | Description                    |
|---------------|--------------------------------|
| `GET /healthz`| Health check                   |
| `GET /spec`   | OpenAPI 3.0 JSON               |
| `GET /docs`   | Scalar UI (reads OpenAPI spec) |
