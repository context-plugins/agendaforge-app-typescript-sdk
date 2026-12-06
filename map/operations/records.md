<!-- Generated file — do not edit; regenerated with the SDK. -->

# Records — operations

Accessor: `client.records` · Source: `src/resources/records.ts` · 7 operations · Request and error types: namespace `Records`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `agendaforge-app`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContact

- **Signature**: `createContact(request: Records.CreateContactRequestParams, options?: RequestOptions): ApiPromise<Contact, Records.CreateContactError>`
- **Wire**: `POST /api/v1/contacts`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `Contact`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Records.CreateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [409] `Error` · `"error6"` [429] `Error` · `"error7"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.CreateContactRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateContactRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateContactRequest` | `createContactRequestSchema` | `src/models/create-contact-request.ts` |
| `Contact` | `contactSchema` | `src/models/contact.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### createContactsBatch

- **Signature**: `createContactsBatch(request: Records.CreateContactsBatchRequest, options?: RequestOptions): ApiPromise<BatchContactsResponse, Records.CreateContactsBatchError>`
- **Wire**: `POST /api/v1/contacts/batch`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `BatchContactsResponse`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Records.CreateContactsBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [409] `Error` · `"error6"` [429] `Error` · `"error7"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.CreateContactsBatchRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `BatchContactsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchContactsRequest` | `batchContactsRequestSchema` | `src/models/batch-contacts-request.ts` |
| `BatchContactsResponse` | `batchContactsResponseSchema` | `src/models/batch-contacts-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### createSession

- **Signature**: `createSession(request: Records.CreateSessionRequestParams, options?: RequestOptions): ApiPromise<Session, Records.CreateSessionError>`
- **Wire**: `POST /api/v1/sessions`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `Session`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Records.CreateSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [409] `Error` · `"error6"` [429] `Error` · `"error7"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.CreateSessionRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateSessionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSessionRequest` | `createSessionRequestSchema` | `src/models/create-session-request.ts` |
| `Session` | `sessionSchema` | `src/models/session.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### createSponsor

- **Signature**: `createSponsor(request: Records.CreateSponsorRequestParams, options?: RequestOptions): ApiPromise<Sponsor, Records.CreateSponsorError>`
- **Wire**: `POST /api/v1/sponsors`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `Sponsor`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Records.CreateSponsorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [409] `Error` · `"error6"` [429] `Error` · `"error7"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.CreateSponsorRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateSponsorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSponsorRequest` | `createSponsorRequestSchema` | `src/models/create-sponsor-request.ts` |
| `Sponsor` | `sponsorSchema` | `src/models/sponsor.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listContacts

- **Signature**: `listContacts(request?: Records.ListContactsRequest, options?: RequestOptions): ApiPromise<ApiV1ContactsResponse, Records.ListContactsError>`
- **Wire**: `GET /api/v1/contacts`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1ContactsResponse`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Records.ListContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [429] `Error` · `"error6"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.ListContactsRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `25` |
| `cursor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1ContactsResponse` | `apiV1ContactsResponseSchema` | `src/models/api-v1-contacts-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listSessions

- **Signature**: `listSessions(request: Records.ListSessionsRequest, options?: RequestOptions): ApiPromise<ApiV1SessionsResponse, Records.ListSessionsError>`
- **Wire**: `GET /api/v1/sessions`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1SessionsResponse`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Records.ListSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [429] `Error` · `"error6"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.ListSessionsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `eventId` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `25` |
| `cursor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SessionsResponse` | `apiV1SessionsResponseSchema` | `src/models/api-v1-sessions-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listSponsors

- **Signature**: `listSponsors(request: Records.ListSponsorsRequest, options?: RequestOptions): ApiPromise<ApiV1SponsorsResponse, Records.ListSponsorsError>`
- **Wire**: `GET /api/v1/sponsors`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1SponsorsResponse`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Records.ListSponsorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [429] `Error` · `"error6"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.ListSponsorsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `eventId` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `25` |
| `cursor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SponsorsResponse` | `apiV1SponsorsResponseSchema` | `src/models/api-v1-sponsors-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

