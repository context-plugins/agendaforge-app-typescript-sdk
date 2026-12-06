import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1HooksResponseUnsubscribeHook = {
  success: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1HooksResponseUnsubscribeHookSchema: Schema<ApiV1HooksResponseUnsubscribeHook> =
  s.object<ApiV1HooksResponseUnsubscribeHook>(
    {
      success: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
