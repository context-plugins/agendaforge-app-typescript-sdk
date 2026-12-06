# Reference

> Source: [AgendaforgeAppClient](src/client.ts)

## Connection

> Source: [Connection](src/resources/connection.ts)

<details>
<summary><code>getMe(options?: RequestOptions): ApiPromise&lt;ApiV1MeResponse, Connection.GetMeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Auth test / connection label. Returns the organization the key is scoped to. Use this to verify a key before configuring an integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connection.getMe();
  // TODO: Handle 'response' of type ApiV1MeResponse
} catch (err) {
  // TODO: Handle 'err' of type Connection.GetMeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connection.getMe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connection.getMe()`

- **OnSuccess**: <code>[ApiV1MeResponse](src/models/api-v1-me-response.ts)</code>
- **OnError**: throws <code>[Connection.GetMeError](src/resources/connection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connection.getMe().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MeResponse, Connection.GetMeError&gt;</code>, with `result.value` of type <code>[ApiV1MeResponse](src/models/api-v1-me-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise&lt;ApiV1JobsResponse, Jobs.GetJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status and result counters of a job created by POST /api/v1/imports/contacts or POST /api/v1/imports/tickets. A contacts_import job needs a key with public_api; a tickets_import job needs a key with tickets:import. Jobs are retained for 7 days; unknown, expired, and cross-organization ids all answer 404. Poll with backoff (a 1,000-item import typically completes within a minute).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getJob({ id: "some example string" });
  // TODO: Handle 'response' of type ApiV1JobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.getJob({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1JobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The jobId returned by the 202 response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getJob(request)`

- **OnSuccess**: <code>[ApiV1JobsResponse](src/models/unions/api-v1-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.GetJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1JobsResponse, Jobs.GetJobError&gt;</code>, with `result.value` of type <code>[ApiV1JobsResponse](src/models/unions/api-v1-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importContacts(request: Jobs.ImportContactsRequestParams, options?: RequestOptions): ApiPromise&lt;ImportJobAccepted, Jobs.ImportContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Async job pattern: accepts the items, returns 202 Accepted immediately with a job id and statusUrl (also sent as the Location header), and processes the import in the background. Poll GET /api/v1/jobs/{id} until status is completed or failed; the job result carries created/failed counts and up to 50 per-item errors. Items behave exactly like single POST /api/v1/contacts requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.importContacts({
    body: {
      contacts: [
        { firstName: "some example string", lastName: "some example string", email: "user@example.com" },
      ],
    },
  });
  // TODO: Handle 'response' of type ImportJobAccepted
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ImportContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .importContacts({
    body: {
      contacts: [
        { firstName: "some example string", lastName: "some example string", email: "user@example.com" },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportJobAccepted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idempotencyKey?</code> | <code>string</code> | Optional key for safe retries, retained for 24 hours. Repeating the same request on the same endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a different endpoint returns 409. |
| <code>body</code> | <code>[ImportContactsRequest](src/models/import-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.importContacts(request)`

- **OnSuccess**: <code>[ImportJobAccepted](src/models/import-job-accepted.ts)</code>
- **OnError**: throws <code>[Jobs.ImportContactsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.importContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportJobAccepted, Jobs.ImportContactsError&gt;</code>, with `result.value` of type <code>[ImportJobAccepted](src/models/import-job-accepted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importTickets(request: Jobs.ImportTicketsRequestParams, options?: RequestOptions): ApiPromise&lt;TicketsImportJob, Jobs.ImportTicketsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends ticket rows from your own ticketing system to one event, with the same rules as a file import in the app. Requires the tickets:import scope (public_api alone is not enough). Each row is matched by reference: a new reference creates a ticket and needs a name (name, or firstName and lastName) and a ticketType; a reference that already exists may carry only what changed. Rows not in the request are left alone. The event must be activated and set up for imported tickets, and only one import runs per event at a time. Up to 100 tickets are applied inside the request and answer 200 with the job already completed; 101 to 1,000 tickets answer 202 Accepted with a statusUrl (also sent as the Location header) to poll at GET /api/v1/jobs/{id}. Rows fail independently: a row problem counts toward result.failed and is listed in result.errors (first 50) without stopping the other rows. Whole-request problems (an unreadable body, a bad field type, duplicate or too-short scanKey values, more than 50 ticket types) answer 400 and nothing is imported. Besides the per-key limit, each event accepts 12 ticket import requests per minute. With an Idempotency-Key, a repeat of the same request returns the original response (status, body, and Location) with Idempotent-Replay: true, not current progress; poll statusUrl for that.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.importTickets({
    body: {
      eventId: "k17e8m2q5n9p3r6s1t4v",
      tickets: [
        {
          reference: "b7c1e0aa-0000-4000-8000-00000000a001",
          name: "Ana Okafor",
          email: "ana@forgelabs.example",
          company: "Forge Labs",
          title: "Head of Platform",
          ticketType: "General",
          status: "valid",
          scanKey: "5d2f9c10-0000-4000-8000-00000000b001",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type TicketsImportJob
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ImportTicketsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .importTickets({
    body: {
      eventId: "k17e8m2q5n9p3r6s1t4v",
      tickets: [
        {
          reference: "b7c1e0aa-0000-4000-8000-00000000a001",
          name: "Ana Okafor",
          email: "ana@forgelabs.example",
          company: "Forge Labs",
          title: "Head of Platform",
          ticketType: "General",
          status: "valid",
          scanKey: "5d2f9c10-0000-4000-8000-00000000b001",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TicketsImportJob
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idempotencyKey?</code> | <code>string</code> | Optional key for safe retries, retained for 24 hours. Repeating the same request on the same endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a different endpoint returns 409. |
| <code>body</code> | <code>[ImportTicketsRequest](src/models/import-tickets-request.ts)</code> | A JSON object of at most 2 MB. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.importTickets(request)`

- **OnSuccess**: <code>[TicketsImportJob](src/models/tickets-import-job.ts)</code>
- **OnError**: throws <code>[Jobs.ImportTicketsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.importTickets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TicketsImportJob, Jobs.ImportTicketsError&gt;</code>, with `result.value` of type <code>[TicketsImportJob](src/models/tickets-import-job.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Records

> Source: [Records](src/resources/records.ts)

<details>
<summary><code>createContact(request: Records.CreateContactRequestParams, options?: RequestOptions): ApiPromise&lt;Contact, Records.CreateContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a contact in the key's organization and fires the contact.added trigger. Duplicate emails are rejected with 400 VALIDATION_ERROR.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.createContact({
    body: { firstName: "some example string", lastName: "some example string", email: "user@example.com" },
  });
  // TODO: Handle 'response' of type Contact
} catch (err) {
  // TODO: Handle 'err' of type Records.CreateContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .createContact({
    body: { firstName: "some example string", lastName: "some example string", email: "user@example.com" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Contact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idempotencyKey?</code> | <code>string</code> | Optional key for safe retries, retained for 24 hours. Repeating the same request on the same endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a different endpoint returns 409. |
| <code>body</code> | <code>[CreateContactRequest](src/models/create-contact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.createContact(request)`

- **OnSuccess**: <code>[Contact](src/models/contact.ts)</code>
- **OnError**: throws <code>[Records.CreateContactError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.createContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Contact, Records.CreateContactError&gt;</code>, with `result.value` of type <code>[Contact](src/models/contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createContactsBatch(request: Records.CreateContactsBatchRequest, options?: RequestOptions): ApiPromise&lt;BatchContactsResponse, Records.CreateContactsBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Synchronous batch create. Each item behaves exactly like a single POST /api/v1/contacts request (same validation, same contact.added trigger). Items succeed or fail independently: the response pairs every input index with either the created contact or a typed error, so one duplicate email never fails the whole batch. For larger sets use POST /api/v1/imports/contacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.createContactsBatch({
    body: {
      contacts: [
        { firstName: "some example string", lastName: "some example string", email: "user@example.com" },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Records.CreateContactsBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .createContactsBatch({
    body: {
      contacts: [
        { firstName: "some example string", lastName: "some example string", email: "user@example.com" },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idempotencyKey?</code> | <code>string</code> | Optional key for safe retries, retained for 24 hours. Repeating the same request on the same endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a different endpoint returns 409. |
| <code>body</code> | <code>[BatchContactsRequest](src/models/batch-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.createContactsBatch(request)`

- **OnSuccess**: <code>[BatchContactsResponse](src/models/batch-contacts-response.ts)</code>
- **OnError**: throws <code>[Records.CreateContactsBatchError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.createContactsBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchContactsResponse, Records.CreateContactsBatchError&gt;</code>, with `result.value` of type <code>[BatchContactsResponse](src/models/batch-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSession(request: Records.CreateSessionRequestParams, options?: RequestOptions): ApiPromise&lt;Session, Records.CreateSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a session on an event owned by the key's organization and fires the session.added trigger. A session must be accepted before it can be scheduled. Supply an accepted-category statusId from this event when assigning a time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.createSession({
    body: { eventId: "some example string", title: "some example string" },
  });
  // TODO: Handle 'response' of type Session
} catch (err) {
  // TODO: Handle 'err' of type Records.CreateSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .createSession({ body: { eventId: "some example string", title: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Session
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idempotencyKey?</code> | <code>string</code> | Optional key for safe retries, retained for 24 hours. Repeating the same request on the same endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a different endpoint returns 409. |
| <code>body</code> | <code>[CreateSessionRequest](src/models/create-session-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.createSession(request)`

- **OnSuccess**: <code>[Session](src/models/session.ts)</code>
- **OnError**: throws <code>[Records.CreateSessionError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.createSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Session, Records.CreateSessionError&gt;</code>, with `result.value` of type <code>[Session](src/models/session.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSponsor(request: Records.CreateSponsorRequestParams, options?: RequestOptions): ApiPromise&lt;Sponsor, Records.CreateSponsorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a sponsor on an event owned by the key's organization and fires the sponsor.added trigger.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.createSponsor({
    body: { eventId: "some example string", name: "some example string" },
  });
  // TODO: Handle 'response' of type Sponsor
} catch (err) {
  // TODO: Handle 'err' of type Records.CreateSponsorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .createSponsor({ body: { eventId: "some example string", name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Sponsor
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idempotencyKey?</code> | <code>string</code> | Optional key for safe retries, retained for 24 hours. Repeating the same request on the same endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a different endpoint returns 409. |
| <code>body</code> | <code>[CreateSponsorRequest](src/models/create-sponsor-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.createSponsor(request)`

- **OnSuccess**: <code>[Sponsor](src/models/sponsor.ts)</code>
- **OnError**: throws <code>[Records.CreateSponsorError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.createSponsor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Sponsor, Records.CreateSponsorError&gt;</code>, with `result.value` of type <code>[Sponsor](src/models/sponsor.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContacts(request?: Records.ListContactsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ContactsResponse, Records.ListContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the organization's contacts, newest first. Page with ?limit= (1-100, default 25) and ?cursor= (the previous response's nextCursor). The cursor is opaque; never construct one. Objects match the Contact shape emitted by webhooks and POST /api/v1/contacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.listContacts();
  // TODO: Handle 'response' of type ApiV1ContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Records.ListContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.listContacts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Page size, 1-100. Defaults to 25; values above 100 are clamped to 100.<br>**Default**: 25 |
| <code>cursor?</code> | <code>string</code> | Opaque continuation token from the previous response's nextCursor. Omit for the first page. A malformed cursor answers 400 VALIDATION_ERROR. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.listContacts(request)`

- **OnSuccess**: <code>[ApiV1ContactsResponse](src/models/api-v1-contacts-response.ts)</code>
- **OnError**: throws <code>[Records.ListContactsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.listContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ContactsResponse, Records.ListContactsError&gt;</code>, with `result.value` of type <code>[ApiV1ContactsResponse](src/models/api-v1-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSessions(request: Records.ListSessionsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SessionsResponse, Records.ListSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists sessions on one event owned by the key's organization, newest first. eventId is required; page with ?limit= (1-100, default 25) and ?cursor=. Objects match the Session shape emitted by webhooks and POST /api/v1/sessions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.listSessions({ eventId: "some example string" });
  // TODO: Handle 'response' of type ApiV1SessionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Records.ListSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.listSessions({ eventId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SessionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>string</code> | The event to list within; must be owned by the key's organization (anything else answers 403 FORBIDDEN). |
| <code>limit?</code> | <code>number</code> | Page size, 1-100. Defaults to 25; values above 100 are clamped to 100.<br>**Default**: 25 |
| <code>cursor?</code> | <code>string</code> | Opaque continuation token from the previous response's nextCursor. Omit for the first page. A malformed cursor answers 400 VALIDATION_ERROR. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.listSessions(request)`

- **OnSuccess**: <code>[ApiV1SessionsResponse](src/models/api-v1-sessions-response.ts)</code>
- **OnError**: throws <code>[Records.ListSessionsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.listSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SessionsResponse, Records.ListSessionsError&gt;</code>, with `result.value` of type <code>[ApiV1SessionsResponse](src/models/api-v1-sessions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSponsors(request: Records.ListSponsorsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SponsorsResponse, Records.ListSponsorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists sponsors on one event owned by the key's organization, newest first. eventId is required; page with ?limit= (1-100, default 25) and ?cursor=. Objects match the Sponsor shape emitted by webhooks and POST /api/v1/sponsors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.listSponsors({ eventId: "some example string" });
  // TODO: Handle 'response' of type ApiV1SponsorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Records.ListSponsorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.listSponsors({ eventId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SponsorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>string</code> | The event to list within; must be owned by the key's organization (anything else answers 403 FORBIDDEN). |
| <code>limit?</code> | <code>number</code> | Page size, 1-100. Defaults to 25; values above 100 are clamped to 100.<br>**Default**: 25 |
| <code>cursor?</code> | <code>string</code> | Opaque continuation token from the previous response's nextCursor. Omit for the first page. A malformed cursor answers 400 VALIDATION_ERROR. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.listSponsors(request)`

- **OnSuccess**: <code>[ApiV1SponsorsResponse](src/models/api-v1-sponsors-response.ts)</code>
- **OnError**: throws <code>[Records.ListSponsorsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.listSponsors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SponsorsResponse, Records.ListSponsorsError&gt;</code>, with `result.value` of type <code>[ApiV1SponsorsResponse](src/models/api-v1-sponsors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Webhooks

> Source: [Webhooks](src/resources/webhooks.ts)

<details>
<summary><code>getTriggerSample(request: Webhooks.GetTriggerSampleRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TriggersSampleResponse[], Webhooks.GetTriggerSampleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns recent records for field mapping in integration builders. Each object matches the payload field of a live webhook delivery exactly; the delivery additionally wraps it in an { event, timestamp, payload } envelope. May be an empty array for a new organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getTriggerSample({ event: WebhookEvent.ContactAdded });
  // TODO: Handle 'response' of type ApiV1TriggersSampleResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetTriggerSampleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getTriggerSample({ event: WebhookEvent.ContactAdded }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TriggersSampleResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>event</code> | <code>[WebhookEvent](src/models/webhook-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getTriggerSample(request)`

- **OnSuccess**: <code>[ApiV1TriggersSampleResponse](src/models/unions/api-v1-triggers-sample-response.ts)[]</code>
- **OnError**: throws <code>[Webhooks.GetTriggerSampleError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getTriggerSample(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TriggersSampleResponse[], Webhooks.GetTriggerSampleError&gt;</code>, with `result.value` of type <code>[ApiV1TriggersSampleResponse](src/models/unions/api-v1-triggers-sample-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>subscribeHook(request: Webhooks.SubscribeHookRequest, options?: RequestOptions): ApiPromise&lt;ApiV1HooksResponse, Webhooks.SubscribeHookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Re-subscribing the same URL and event is a no-op that returns the existing subscription id. Each delivery POSTs an envelope of the form { event, timestamp, payload }, where payload is the resource object; map payload.* rather than the top level. Deliveries are retried up to 3 times and carry an X-Webhook-Signature header (HMAC-SHA256 of the raw request body, keyed with the endpoint signing secret). This endpoint does not return that secret, so a subscription made here cannot be verified; use a long, unguessable target URL over HTTPS. Webhooks added in the AgendaForge app show their secret once, at creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.subscribeHook({
    body: { event: WebhookEvent.ContactAdded, targetUrl: "https://example.com" },
  });
  // TODO: Handle 'response' of type ApiV1HooksResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.SubscribeHookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .subscribeHook({ body: { event: WebhookEvent.ContactAdded, targetUrl: "https://example.com" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1HooksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>source?</code> | <code>[Source](src/models/source.ts)</code> | Tags the platform the subscription belongs to. Anything other than "make" or "n8n" (including omitting the parameter) records "zapier". |
| <code>body</code> | <code>[ApiV1HooksRequest](src/models/api-v1-hooks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.subscribeHook(request)`

- **OnSuccess**: <code>[ApiV1HooksResponse](src/models/api-v1-hooks-response.ts)</code>
- **OnError**: throws <code>[Webhooks.SubscribeHookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.subscribeHook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1HooksResponse, Webhooks.SubscribeHookError&gt;</code>, with `result.value` of type <code>[ApiV1HooksResponse](src/models/api-v1-hooks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unsubscribeHook(request: Webhooks.UnsubscribeHookRequest, options?: RequestOptions): ApiPromise&lt;ApiV1HooksResponseUnsubscribeHook, Webhooks.UnsubscribeHookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Idempotent: deleting an unknown or already-deleted id returns success.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.unsubscribeHook({ id: "some example string" });
  // TODO: Handle 'response' of type ApiV1HooksResponseUnsubscribeHook
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.UnsubscribeHookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.unsubscribeHook({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1HooksResponseUnsubscribeHook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The subscription id returned by POST /api/v1/hooks. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.unsubscribeHook(request)`

- **OnSuccess**: <code>[ApiV1HooksResponseUnsubscribeHook](src/models/api-v1-hooks-response-unsubscribe-hook.ts)</code>
- **OnError**: throws <code>[Webhooks.UnsubscribeHookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.unsubscribeHook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1HooksResponseUnsubscribeHook, Webhooks.UnsubscribeHookError&gt;</code>, with `result.value` of type <code>[ApiV1HooksResponseUnsubscribeHook](src/models/api-v1-hooks-response-unsubscribe-hook.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AgendaforgeAppError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

