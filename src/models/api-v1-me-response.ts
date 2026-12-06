import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1MeResponse = {
  /** Opaque organization id. */
  orgId: string;
  /** Display name of the organization. */
  orgName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1MeResponseSchema: Schema<ApiV1MeResponse> = s.object<ApiV1MeResponse>(
  {
    orgId: s.string(),
    orgName: s.string(),
  },
  { additionalProperties: s.json() },
);
