<!-- Generated file — do not edit; regenerated with the SDK. -->

# Connection — operations

Accessor: `client.connection` · Source: `src/resources/connection.ts` · 1 operation · Request and error types: namespace `Connection`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `agendaforge-app`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMe

- **Signature**: `getMe(options?: RequestOptions): ApiPromise<ApiV1MeResponse, Connection.GetMeError>`
- **Wire**: `GET /api/v1/me`
- **Auth**: any of `bearerApiKey`, `headerApiKey` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MeResponse`
- **Error**: `AgendaforgeAppError` with `kind: "api"`, an instance of `Connection.GetMeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [403] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"error5"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1MeResponse` | `apiV1MeResponseSchema` | `src/models/api-v1-me-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

