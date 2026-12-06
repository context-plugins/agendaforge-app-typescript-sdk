import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";
import {
  errorResultAgendaForgePublicRestRecordsApiSchema,
  type ErrorResultAgendaForgePublicRestRecordsApi,
} from "./error-result-agenda-forge-public-rest-records-api.js";
import {
  statusAgendaForgePublicRestRecordsApiSchema,
  type StatusAgendaForgePublicRestRecordsApi,
} from "./status-agenda-forge-public-rest-records-api.js";

export type ResultAgendaForgePublicRestRecordsApi = {
  /** Position in the request array. */
  index: number;
  status: StatusAgendaForgePublicRestRecordsApi;
  /** Emitted identically by webhook deliveries, trigger samples, and the create response. */
  contact?: Contact;
  /** Present when status is "error"; same code vocabulary as top-level errors. */
  error?: ErrorResultAgendaForgePublicRestRecordsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultAgendaForgePublicRestRecordsApiSchema: Schema<ResultAgendaForgePublicRestRecordsApi> =
  s.object<ResultAgendaForgePublicRestRecordsApi>(
    {
      index: s.int(),
      status: statusAgendaForgePublicRestRecordsApiSchema,
      contact: s.optional(s.lazy(() => contactSchema)),
      error: s.optional(s.lazy(() => errorResultAgendaForgePublicRestRecordsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
