<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 3 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `agendaforge-app`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getJob

- **Signature**: `getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise<ApiV1JobsResponse, Jobs.GetJobError>`
- **Wire**: `GET /api/v1/jobs/{id}`
- **Auth**: any of `bearerApiKey`, `headerApiKey`, `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1JobsResponse`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Jobs.GetJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [429] `Error` · `"error6"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.GetJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1JobsResponse` | `apiV1JobsResponseSchema` | `src/models/unions/api-v1-jobs-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### importContacts

- **Signature**: `importContacts(request: Jobs.ImportContactsRequestParams, options?: RequestOptions): ApiPromise<ImportJobAccepted, Jobs.ImportContactsError>`
- **Wire**: `POST /api/v1/imports/contacts`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ImportJobAccepted`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Jobs.ImportContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [409] `Error` · `"error6"` [429] `Error` · `"error7"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ImportContactsRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `ImportContactsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportContactsRequest` | `importContactsRequestSchema` | `src/models/import-contacts-request.ts` |
| `ImportJobAccepted` | `importJobAcceptedSchema` | `src/models/import-job-accepted.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### importTickets

- **Signature**: `importTickets(request: Jobs.ImportTicketsRequestParams, options?: RequestOptions): ApiPromise<TicketsImportJob, Jobs.ImportTicketsError>`
- **Wire**: `POST /api/v1/imports/tickets`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `TicketsImportJob`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Jobs.ImportTicketsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [402] `Error` · `"error4"` [403] `Error` · `"error5"` [404] `Error` · `"error6"` [409] `Error` · `"error7"` [429] `Error` · `"error8"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ImportTicketsRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `ImportTicketsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportTicketsRequest` | `importTicketsRequestSchema` | `src/models/import-tickets-request.ts` |
| `TicketsImportJob` | `ticketsImportJobSchema` | `src/models/tickets-import-job.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

