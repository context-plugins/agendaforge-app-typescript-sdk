import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorResultTicketsImportJob = {
  /** Zero-based position in the tickets array. */
  index: number;
  /** The row's reference, or null when it is withheld. */
  reference: string | null;
  code: string;
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResultTicketsImportJobSchema: Schema<ErrorResultTicketsImportJob> =
  s.object<ErrorResultTicketsImportJob>(
    {
      index: s.int(),
      reference: s.nullable(s.string()),
      code: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
