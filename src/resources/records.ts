import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiV1ContactsResponseSchema,
  type ApiV1ContactsResponse,
} from "../models/api-v1-contacts-response.js";
import {
  apiV1SessionsResponseSchema,
  type ApiV1SessionsResponse,
} from "../models/api-v1-sessions-response.js";
import {
  apiV1SponsorsResponseSchema,
  type ApiV1SponsorsResponse,
} from "../models/api-v1-sponsors-response.js";
import {
  batchContactsRequestInternalSchema,
  batchContactsRequestSchema,
  type BatchContactsRequest,
} from "../models/batch-contacts-request.js";
import {
  batchContactsResponseSchema,
  type BatchContactsResponse,
} from "../models/batch-contacts-response.js";
import { contactSchema, type Contact } from "../models/contact.js";
import {
  createContactRequestInternalSchema,
  createContactRequestSchema,
  type CreateContactRequest,
} from "../models/create-contact-request.js";
import { createSessionRequestSchema, type CreateSessionRequest } from "../models/create-session-request.js";
import { createSponsorRequestSchema, type CreateSponsorRequest } from "../models/create-sponsor-request.js";
import { errorSchema, type Error } from "../models/error.js";
import { sessionSchema, type Session } from "../models/session.js";
import { sponsorSchema, type Sponsor } from "../models/sponsor.js";
import type { Servers } from "../servers.js";

/**
 * Cursor-paginated lists, create actions, and batch create for contacts, sessions, and sponsors.
 */
export class Records {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a contact
   *
   * @remarks
   * Creates a contact in the key's organization and fires the contact.added trigger. Duplicate
   * emails are rejected with 400 VALIDATION_ERROR.
   *
   * @returns The created contact.
   *
   * @throws {@link Records.CreateContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContact(
    request: Records.CreateContactRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Contact, Records.CreateContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/contacts"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createContactRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: contactSchema },
        errorFactory: Records.CreateContactError,
      },
      options,
    );
  }

  /**
   * Create up to 100 contacts in one request
   *
   * @remarks
   * Synchronous batch create. Each item behaves exactly like a single POST /api/v1/contacts request
   * (same validation, same contact.added trigger). Items succeed or fail independently: the
   * response pairs every input index with either the created contact or a typed error, so one
   * duplicate email never fails the whole batch. For larger sets use POST /api/v1/imports/contacts.
   *
   * @returns Per-item results in input order plus a summary. HTTP 200 even when some items fail;
   * inspect results[].status.
   *
   * @throws {@link Records.CreateContactsBatchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContactsBatch(
    request: Records.CreateContactsBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchContactsResponse, Records.CreateContactsBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/contacts/batch"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: batchContactsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: batchContactsResponseSchema },
        errorFactory: Records.CreateContactsBatchError,
      },
      options,
    );
  }

  /**
   * Create a session
   *
   * @remarks
   * Creates a session on an event owned by the key's organization and fires the session.added
   * trigger. A session must be accepted before it can be scheduled. Supply an accepted-category
   * statusId from this event when assigning a time.
   *
   * @returns The created session.
   *
   * @throws {@link Records.CreateSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSession(
    request: Records.CreateSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Session, Records.CreateSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/sessions"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createSessionRequestSchema },
      },
      {
        success: { kind: "json", schema: sessionSchema },
        errorFactory: Records.CreateSessionError,
      },
      options,
    );
  }

  /**
   * Create a sponsor
   *
   * @remarks
   * Creates a sponsor on an event owned by the key's organization and fires the sponsor.added
   * trigger.
   *
   * @returns The created sponsor.
   *
   * @throws {@link Records.CreateSponsorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSponsor(
    request: Records.CreateSponsorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Sponsor, Records.CreateSponsorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/sponsors"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: createSponsorRequestSchema },
      },
      {
        success: { kind: "json", schema: sponsorSchema },
        errorFactory: Records.CreateSponsorError,
      },
      options,
    );
  }

  /**
   * List contacts (cursor-paginated)
   *
   * @remarks
   * Lists the organization's contacts, newest first. Page with ?limit= (1-100, default 25) and
   * ?cursor= (the previous response's nextCursor). The cursor is opaque; never construct one.
   * Objects match the Contact shape emitted by webhooks and POST /api/v1/contacts.
   *
   * @returns One page of contacts, newest first.
   *
   * @throws {@link Records.ListContactsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContacts(
    request: Records.ListContactsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1ContactsResponse, Records.ListContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/contacts"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1ContactsResponseSchema },
        errorFactory: Records.ListContactsError,
      },
      options,
    );
  }

  /**
   * List an event's sessions (cursor-paginated)
   *
   * @remarks
   * Lists sessions on one event owned by the key's organization, newest first. eventId is required;
   * page with ?limit= (1-100, default 25) and ?cursor=. Objects match the Session shape emitted by
   * webhooks and POST /api/v1/sessions.
   *
   * @returns One page of sessions, newest first.
   *
   * @throws {@link Records.ListSessionsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSessions(
    request: Records.ListSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1SessionsResponse, Records.ListSessionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sessions"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [
          { name: "eventId", value: request.eventId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1SessionsResponseSchema },
        errorFactory: Records.ListSessionsError,
      },
      options,
    );
  }

  /**
   * List an event's sponsors (cursor-paginated)
   *
   * @remarks
   * Lists sponsors on one event owned by the key's organization, newest first. eventId is required;
   * page with ?limit= (1-100, default 25) and ?cursor=. Objects match the Sponsor shape emitted by
   * webhooks and POST /api/v1/sponsors.
   *
   * @returns One page of sponsors, newest first.
   *
   * @throws {@link Records.ListSponsorsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSponsors(
    request: Records.ListSponsorsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1SponsorsResponse, Records.ListSponsorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sponsors"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [
          { name: "eventId", value: request.eventId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1SponsorsResponseSchema },
        errorFactory: Records.ListSponsorsError,
      },
      options,
    );
  }
}

export namespace Records {
  export type CreateContactRequestParams = {
    /**
     * Optional key for safe retries, retained for 24 hours. Repeating the same request on the same
     * endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a
     * different endpoint returns 409.
     */
    idempotencyKey?: string;
    body: CreateContactRequest;
  };

  export const createContactRequestParamsSchema: Schema<CreateContactRequestParams> = s.lazySchema(() =>
    s.object<CreateContactRequestParams>({
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: createContactRequestSchema,
    }),
  );

  export class CreateContactError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error7", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error7", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type CreateContactsBatchRequest = {
    /**
     * Optional key for safe retries, retained for 24 hours. Repeating the same request on the same
     * endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a
     * different endpoint returns 409.
     */
    idempotencyKey?: string;
    body: BatchContactsRequest;
  };

  export const createContactsBatchRequestSchema: Schema<CreateContactsBatchRequest> = s.lazySchema(() =>
    s.object<CreateContactsBatchRequest>({
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: batchContactsRequestSchema,
    }),
  );

  export class CreateContactsBatchError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error7", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactsBatchError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error7", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type CreateSessionRequestParams = {
    /**
     * Optional key for safe retries, retained for 24 hours. Repeating the same request on the same
     * endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a
     * different endpoint returns 409.
     */
    idempotencyKey?: string;
    body: CreateSessionRequest;
  };

  export const createSessionRequestParamsSchema: Schema<CreateSessionRequestParams> = s.lazySchema(() =>
    s.object<CreateSessionRequestParams>({
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: createSessionRequestSchema,
    }),
  );

  export class CreateSessionError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error7", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSessionError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error7", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type CreateSponsorRequestParams = {
    /**
     * Optional key for safe retries, retained for 24 hours. Repeating the same request on the same
     * endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a
     * different endpoint returns 409.
     */
    idempotencyKey?: string;
    body: CreateSponsorRequest;
  };

  export const createSponsorRequestParamsSchema: Schema<CreateSponsorRequestParams> = s.lazySchema(() =>
    s.object<CreateSponsorRequestParams>({
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: createSponsorRequestSchema,
    }),
  );

  export class CreateSponsorError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error7", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSponsorError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error7", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListContactsRequest = {
    /** Page size, 1-100. Defaults to 25; values above 100 are clamped to 100. @default 25 */
    limit?: number;
    /**
     * Opaque continuation token from the previous response's nextCursor. Omit for the first page. A
     * malformed cursor answers 400 VALIDATION_ERROR.
     */
    cursor?: string;
  };

  export const listContactsRequestSchema: Schema<ListContactsRequest> = s.lazySchema(() =>
    s.object<ListContactsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      cursor: s.optional(s.string()),
    }),
  );

  export class ListContactsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListSessionsRequest = {
    /**
     * The event to list within; must be owned by the key's organization (anything else answers 403
     * FORBIDDEN).
     */
    eventId: string;
    /** Page size, 1-100. Defaults to 25; values above 100 are clamped to 100. @default 25 */
    limit?: number;
    /**
     * Opaque continuation token from the previous response's nextCursor. Omit for the first page. A
     * malformed cursor answers 400 VALIDATION_ERROR.
     */
    cursor?: string;
  };

  export const listSessionsRequestSchema: Schema<ListSessionsRequest> = s.lazySchema(() =>
    s.object<ListSessionsRequest>({
      eventId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      cursor: s.optional(s.string()),
    }),
  );

  export class ListSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSessionsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListSponsorsRequest = {
    /**
     * The event to list within; must be owned by the key's organization (anything else answers 403
     * FORBIDDEN).
     */
    eventId: string;
    /** Page size, 1-100. Defaults to 25; values above 100 are clamped to 100. @default 25 */
    limit?: number;
    /**
     * Opaque continuation token from the previous response's nextCursor. Omit for the first page. A
     * malformed cursor answers 400 VALIDATION_ERROR.
     */
    cursor?: string;
  };

  export const listSponsorsRequestSchema: Schema<ListSponsorsRequest> = s.lazySchema(() =>
    s.object<ListSponsorsRequest>({
      eventId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      cursor: s.optional(s.string()),
    }),
  );

  export class ListSponsorsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSponsorsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
