import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorResultTicketsImportJobSchema,
  type ErrorResultTicketsImportJob,
} from "./error-result-tickets-import-job.js";

export type ResultTicketsImportJob = {
  total: number;
  /** Rows handled so far, failed rows included; equals total when done. */
  processed: number;
  /** New tickets. */
  created: number;
  /** Existing tickets that changed. */
  updated: number;
  /** Existing tickets with nothing to change. */
  unchanged: number;
  /** Tickets cancelled or refunded. */
  cancelled: number;
  /** Cancelled or refunded tickets made valid again. */
  restored: number;
  /** Rows not applied. */
  failed: number;
  /**
   * Row failures (first 50). code is one of missing_reference, reference_too_long,
   * reference_mangled, reference_reserved, duplicate_reference, missing_name, invalid_email,
   * missing_ticket_type, unknown_status, scan_key_reserved, scan_key_length, scan_key_taken,
   * invalid_date, field_too_long, missing_fields, checked_in, event_full, type_catalogue_full. A
   * job that stops early reports one CONFLICT entry and status failed.
   */
  errors: ErrorResultTicketsImportJob[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultTicketsImportJobSchema: Schema<ResultTicketsImportJob> = s.object<ResultTicketsImportJob>(
  {
    total: s.int(),
    processed: s.int(),
    created: s.int(),
    updated: s.int(),
    unchanged: s.int(),
    cancelled: s.int(),
    restored: s.int(),
    failed: s.int(),
    errors: s.array(s.lazy(() => errorResultTicketsImportJobSchema)),
  },
  { additionalProperties: s.json() },
);
