import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { apiV1HooksRequestInternalSchema, type ApiV1HooksRequest } from "../models/api-v1-hooks-request.js";
import {
  apiV1HooksResponseUnsubscribeHookSchema,
  type ApiV1HooksResponseUnsubscribeHook,
} from "../models/api-v1-hooks-response-unsubscribe-hook.js";
import { apiV1HooksResponseSchema, type ApiV1HooksResponse } from "../models/api-v1-hooks-response.js";
import { errorSchema, type Error } from "../models/error.js";
import { sourceSchema, type Source } from "../models/source.js";
import {
  apiV1TriggersSampleResponseSchema,
  type ApiV1TriggersSampleResponse,
} from "../models/unions/api-v1-triggers-sample-response.js";
import { webhookEventSchema, type WebhookEvent } from "../models/webhook-event.js";
import type { Servers } from "../servers.js";

/**
 * REST Hook subscriptions for trigger events, plus sample records for field mapping.
 */
export class Webhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Pull sample records for a trigger event
   *
   * @remarks
   * Returns recent records for field mapping in integration builders. Each object matches the
   * payload field of a live webhook delivery exactly; the delivery additionally wraps it in an {
   * event, timestamp, payload } envelope. May be an empty array for a new organization.
   *
   * @returns Recent records shaped like the corresponding delivery payload (Contact, Session, or
   * Sponsor for their events; submission, review, speaker, and event payloads for the rest).
   *
   * @throws {@link Webhooks.GetTriggerSampleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTriggerSample(
    request: Webhooks.GetTriggerSampleRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TriggersSampleResponse[], Webhooks.GetTriggerSampleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/triggers/{event}/sample"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [{ name: "event", value: request.event, schema: webhookEventSchema }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => apiV1TriggersSampleResponseSchema)) },
        errorFactory: Webhooks.GetTriggerSampleError,
      },
      options,
    );
  }

  /**
   * Subscribe a target URL to a trigger event (REST Hook)
   *
   * @remarks
   * Re-subscribing the same URL and event is a no-op that returns the existing subscription id.
   * Each delivery POSTs an envelope of the form { event, timestamp, payload }, where payload is the
   * resource object; map payload.* rather than the top level. Deliveries are retried up to 3 times
   * and carry an X-Webhook-Signature header (HMAC-SHA256 of the raw request body, keyed with the
   * endpoint signing secret). This endpoint does not return that secret, so a subscription made
   * here cannot be verified; use a long, unguessable target URL over HTTPS. Webhooks added in the
   * AgendaForge app show their secret once, at creation.
   *
   * @returns The subscription id (existing id when re-subscribing).
   *
   * @throws {@link Webhooks.SubscribeHookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  subscribeHook(
    request: Webhooks.SubscribeHookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1HooksResponse, Webhooks.SubscribeHookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/hooks"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [],
        query: [{ name: "source", value: request.source, schema: s.optional(s.lazy(() => sourceSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: apiV1HooksRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV1HooksResponseSchema },
        errorFactory: Webhooks.SubscribeHookError,
      },
      options,
    );
  }

  /**
   * Remove a webhook subscription
   *
   * @remarks
   * Idempotent: deleting an unknown or already-deleted id returns success.
   *
   * @returns The subscription is gone.
   *
   * @throws {@link Webhooks.UnsubscribeHookError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AgendaforgeAppError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unsubscribeHook(
    request: Webhooks.UnsubscribeHookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1HooksResponseUnsubscribeHook, Webhooks.UnsubscribeHookError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/hooks/{id}"),
        auth: anyAuth(this.#auth.bearerApiKey, this.#auth.headerApiKey),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1HooksResponseUnsubscribeHookSchema },
        errorFactory: Webhooks.UnsubscribeHookError,
      },
      options,
    );
  }
}

export namespace Webhooks {
  export type GetTriggerSampleRequest = {
    event: WebhookEvent;
  };

  export class GetTriggerSampleError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTriggerSampleError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type SubscribeHookRequest = {
    /**
     * Tags the platform the subscription belongs to. Anything other than "make" or "n8n" (including
     * omitting the parameter) records "zapier".
     */
    source?: Source;
    body: ApiV1HooksRequest;
  };

  export class SubscribeHookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubscribeHookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type UnsubscribeHookRequest = {
    /** The subscription id returned by POST /api/v1/hooks. */
    id: string;
  };

  export class UnsubscribeHookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnsubscribeHookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 500, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
