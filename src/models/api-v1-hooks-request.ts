import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookEventSchema, type WebhookEvent } from "./webhook-event.js";

export type ApiV1HooksRequest = {
  /** Trigger event names accepted by POST /api/v1/hooks and GET /api/v1/triggers/{event}/sample. */
  event: WebhookEvent;
  /** The http(s) URL deliveries are POSTed to. */
  targetUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1HooksRequestProperties: s.Shape<ApiV1HooksRequest> = {
  event: webhookEventSchema,
  targetUrl: s.string(),
};

export const apiV1HooksRequestInternalSchema: Schema<ApiV1HooksRequest> = s.object<ApiV1HooksRequest>(
  apiV1HooksRequestProperties,
  { additionalProperties: s.json() },
);

export const apiV1HooksRequestSchema: Schema<ApiV1HooksRequest> = s.lazySchema(() =>
  s.object<ApiV1HooksRequest>(
    {
      ...apiV1HooksRequestProperties,
      targetUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
