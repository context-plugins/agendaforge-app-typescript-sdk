import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Answer = {
  /** Question label; up to 120 characters are kept. */
  label: string;
  /** Answer; up to 300 characters are kept. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const answerSchema: Schema<Answer> = s.object<Answer>(
  {
    label: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
