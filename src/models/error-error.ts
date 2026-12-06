import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithCodeSchema, type ErrorWithCode } from "./error-with-code.js";

/**
 * Every non-2xx response carries this JSON shape. The code is machine-readable; the message is a
 * human-readable resolution hint.
 */
export type ErrorError = {
  error: ErrorWithCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorErrorSchema: Schema<ErrorError> = s.object<ErrorError>(
  {
    error: errorWithCodeSchema,
  },
  { additionalProperties: s.json() },
);
