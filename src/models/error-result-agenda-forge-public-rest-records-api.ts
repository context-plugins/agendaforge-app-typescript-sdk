import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Present when status is "error"; same code vocabulary as top-level errors. */
export type ErrorResultAgendaForgePublicRestRecordsApi = {
  code: string;
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResultAgendaForgePublicRestRecordsApiSchema: Schema<ErrorResultAgendaForgePublicRestRecordsApi> =
  s.object<ErrorResultAgendaForgePublicRestRecordsApi>(
    {
      code: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
