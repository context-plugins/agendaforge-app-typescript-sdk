import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultAgendaForgePublicRestRecordsApiSchema,
  type ResultAgendaForgePublicRestRecordsApi,
} from "./result-agenda-forge-public-rest-records-api.js";
import { summarySchema, type Summary } from "./summary.js";

export type BatchContactsResponse = {
  /** One entry per input item, in input order. */
  results: ResultAgendaForgePublicRestRecordsApi[];
  summary: Summary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchContactsResponseSchema: Schema<BatchContactsResponse> = s.object<BatchContactsResponse>(
  {
    results: s.array(s.lazy(() => resultAgendaForgePublicRestRecordsApiSchema)),
    summary: summarySchema,
  },
  { additionalProperties: s.json() },
);
