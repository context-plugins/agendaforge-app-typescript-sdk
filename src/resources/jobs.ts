import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  importContactsRequestInternalSchema,
  importContactsRequestSchema,
  type ImportContactsRequest,
} from "../models/import-contacts-request.js";
import { importJobAcceptedInternalSchema, type ImportJobAccepted } from "../models/import-job-accepted.js";
import {
  importTicketsRequestInternalSchema,
  importTicketsRequestSchema,
  type ImportTicketsRequest,
} from "../models/import-tickets-request.js";
import { ticketsImportJobInternalSchema, type TicketsImportJob } from "../models/tickets-import-job.js";
import {
  apiV1JobsResponseInternalSchema,
  type ApiV1JobsResponse,
} from "../models/unions/api-v1-jobs-response.js";
import type { Servers } from "../servers.js";

/**
 * Async work: 202 Accepted imports and the pollable job resource.
 */
export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Poll an async job
   *
   * @remarks
   * Returns the current status and result counters of a job created by POST
   * /api/v1/imports/contacts or POST /api/v1/imports/tickets. A contacts_import job needs a key
   * with public_api; a tickets_import job needs a key with tickets:import. Jobs are retained for 7
   * days; unknown, expired, and cross-organization ids all answer 404. Poll with backoff (a
   * 1,000-item import typically completes within a minute).
   *
   * @returns The job with live progress counters. The shape depends on the job type.
   *
   * @throws {@link Jobs.GetJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getJob(
    request: Jobs.GetJobRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1JobsResponse, Jobs.GetJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/jobs/{id}"),
        auth: anyAuth(
          this.#auth.bearerApiKey,
          this.#auth.headerApiKey,
          this.#auth.bearerApiKey,
          this.#auth.headerApiKey,
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1JobsResponseInternalSchema },
        errorFactory: Jobs.GetJobError,
      },
      options,
    );
  }

  /**
   * Import up to 1,000 contacts asynchronously
   *
   * @remarks
   * Async job pattern: accepts the items, returns 202 Accepted immediately with a job id and
   * statusUrl (also sent as the Location header), and processes the import in the background. Poll
   * GET /api/v1/jobs/{id} until status is completed or failed; the job result carries
   * created/failed counts and up to 50 per-item errors. Items behave exactly like single POST
   * /api/v1/contacts requests.
   *
   * @returns The job was accepted. Poll statusUrl (also in the Location header) for progress.
   *
   * @throws {@link Jobs.ImportContactsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importContacts(
    request: Jobs.ImportContactsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ImportJobAccepted, Jobs.ImportContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/imports/contacts"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: importContactsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: importJobAcceptedInternalSchema },
        errorFactory: Jobs.ImportContactsError,
      },
      options,
    );
  }

  /**
   * Add, update, or cancel up to 1,000 imported tickets
   *
   * @remarks
   * Sends ticket rows from your own ticketing system to one event, with the same rules as a file
   * import in the app. Requires the tickets:import scope (public_api alone is not enough). Each row
   * is matched by reference: a new reference creates a ticket and needs a name (name, or firstName
   * and lastName) and a ticketType; a reference that already exists may carry only what changed.
   * Rows not in the request are left alone. The event must be activated and set up for imported
   * tickets, and only one import runs per event at a time. Up to 100 tickets are applied inside the
   * request and answer 200 with the job already completed; 101 to 1,000 tickets answer 202 Accepted
   * with a statusUrl (also sent as the Location header) to poll at GET /api/v1/jobs/{id}. Rows fail
   * independently: a row problem counts toward result.failed and is listed in result.errors (first
   * 50) without stopping the other rows. Whole-request problems (an unreadable body, a bad field
   * type, duplicate or too-short scanKey values, more than 50 ticket types) answer 400 and nothing
   * is imported. Besides the per-key limit, each event accepts 12 ticket import requests per
   * minute. With an Idempotency-Key, a repeat of the same request returns the original response
   * (status, body, and Location) with Idempotent-Replay: true, not current progress; poll statusUrl
   * for that.
   *
   * @returns Up to 100 tickets: the import finished inside the request. The job is completed and
   * result carries the final counts.
   *
   * @throws {@link Jobs.ImportTicketsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importTickets(
    request: Jobs.ImportTicketsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<TicketsImportJob, Jobs.ImportTicketsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/imports/tickets"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "json", value: request.body, schema: importTicketsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: ticketsImportJobInternalSchema },
        errorFactory: Jobs.ImportTicketsError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type GetJobRequest = {
    /** The jobId returned by the 202 response. */
    id: string;
  };

  export class GetJobError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ImportContactsRequestParams = {
    /**
     * Optional key for safe retries, retained for 24 hours. Repeating the same request on the same
     * endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a
     * different endpoint returns 409.
     */
    idempotencyKey?: string;
    body: ImportContactsRequest;
  };

  export const importContactsRequestParamsSchema: Schema<ImportContactsRequestParams> = s.lazySchema(() =>
    s.object<ImportContactsRequestParams>({
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: importContactsRequestSchema,
    }),
  );

  export class ImportContactsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error7", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportContactsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error7", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ImportTicketsRequestParams = {
    /**
     * Optional key for safe retries, retained for 24 hours. Repeating the same request on the same
     * endpoint returns the original response and sets Idempotent-Replay: true. Reusing the key on a
     * different endpoint returns 409.
     */
    idempotencyKey?: string;
    /** A JSON object of at most 2 MB. */
    body: ImportTicketsRequest;
  };

  export const importTicketsRequestParamsSchema: Schema<ImportTicketsRequestParams> = s.lazySchema(() =>
    s.object<ImportTicketsRequestParams>({
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: importTicketsRequestSchema,
    }),
  );

  export class ImportTicketsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error7", Error>
      | Declared<"error8", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportTicketsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 402, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error7", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error8", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
