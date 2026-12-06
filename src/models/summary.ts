import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Summary = {
  total: number;
  created: number;
  failed: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summarySchema: Schema<Summary> = s.object<Summary>(
  {
    total: s.int(),
    created: s.int(),
    failed: s.int(),
  },
  { additionalProperties: s.json() },
);
