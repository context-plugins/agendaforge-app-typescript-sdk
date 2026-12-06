<!-- Generated file — do not edit; regenerated with the SDK. -->

# Webhooks — operations

Accessor: `client.webhooks` · Source: `src/resources/webhooks.ts` · 3 operations · Request and error types: namespace `Webhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `agendaforge-app`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTriggerSample

- **Signature**: `getTriggerSample(request: Webhooks.GetTriggerSampleRequest, options?: RequestOptions): ApiPromise<ApiV1TriggersSampleResponse[], Webhooks.GetTriggerSampleError>`
- **Wire**: `GET /api/v1/triggers/{event}/sample`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TriggersSampleResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Webhooks.GetTriggerSampleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [429] `Error` · `"error6"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetTriggerSampleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `event` | `path` | `WebhookEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEvent` | `webhookEventSchema` | `src/models/webhook-event.ts` |
| `ApiV1TriggersSampleResponse` | `apiV1TriggersSampleResponseSchema` | `src/models/unions/api-v1-triggers-sample-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### subscribeHook

- **Signature**: `subscribeHook(request: Webhooks.SubscribeHookRequest, options?: RequestOptions): ApiPromise<ApiV1HooksResponse, Webhooks.SubscribeHookError>`
- **Wire**: `POST /api/v1/hooks`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1HooksResponse`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Webhooks.SubscribeHookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [429] `Error` · `"error6"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.SubscribeHookRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `source` | `query` | `Source` | no |
| `body` | `body` | `ApiV1HooksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Source` | `sourceSchema` | `src/models/source.ts` |
| `ApiV1HooksRequest` | `apiV1HooksRequestSchema` | `src/models/api-v1-hooks-request.ts` |
| `ApiV1HooksResponse` | `apiV1HooksResponseSchema` | `src/models/api-v1-hooks-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### unsubscribeHook

- **Signature**: `unsubscribeHook(request: Webhooks.UnsubscribeHookRequest, options?: RequestOptions): ApiPromise<ApiV1HooksResponseUnsubscribeHook, Webhooks.UnsubscribeHookError>`
- **Wire**: `DELETE /api/v1/hooks/{id}`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1HooksResponseUnsubscribeHook`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Webhooks.UnsubscribeHookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [403] `Error` · `"error4"` [404] `Error` · `"error5"` [429] `Error` · `"error6"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.UnsubscribeHookRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1HooksResponseUnsubscribeHook` | `apiV1HooksResponseUnsubscribeHookSchema` | `src/models/api-v1-hooks-response-unsubscribe-hook.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

