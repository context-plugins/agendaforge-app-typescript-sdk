import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorResult = {
  index: number;
  code: string;
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResultSchema: Schema<ErrorResult> = s.object<ErrorResult>(
  {
    index: s.int(),
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
