import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1HooksResponse = {
  /** Webhook subscription id. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1HooksResponseSchema: Schema<ApiV1HooksResponse> = s.object<ApiV1HooksResponse>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
