import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorResultSchema, type ErrorResult } from "./error-result.js";

export type Result = {
  total: number;
  /** Items handled so far; equals total when done. */
  processed: number;
  created: number;
  failed: number;
  /** Per-item failures (first 50), each with the failing input index. */
  errors: ErrorResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultSchema: Schema<Result> = s.object<Result>(
  {
    total: s.int(),
    processed: s.int(),
    created: s.int(),
    failed: s.int(),
    errors: s.array(s.lazy(() => errorResultSchema)),
  },
  { additionalProperties: s.json() },
);
