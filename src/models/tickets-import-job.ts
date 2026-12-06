import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultTicketsImportJobSchema, type ResultTicketsImportJob } from "./result-tickets-import-job.js";
import { statusTicketsImportJobSchema, type StatusTicketsImportJob } from "./status-tickets-import-job.js";

/**
 * Returned by POST /api/v1/imports/tickets and by GET /api/v1/jobs/{id} for a tickets_import job.
 */
export type TicketsImportJob = {
  /** Opaque job id. */
  jobId: string;
  /** @default "tickets_import" */
  type?: "tickets_import";
  /**
   * completed in a 200 response; pending in a 202 response. Terminal states are completed and
   * failed; keep polling until one is reached.
   */
  status: StatusTicketsImportJob;
  /** Tickets in the request. */
  total: number;
  /** Poll this URL (GET, a key with tickets:import) for progress. */
  statusUrl: string;
  result: ResultTicketsImportJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ticketsImportJobProperties: s.Shape<TicketsImportJob> = {
  jobId: s.string(),
  type: s.defaulted(s.literal("tickets_import"), "tickets_import"),
  status: statusTicketsImportJobSchema,
  total: s.int(),
  statusUrl: s.string(),
  result: resultTicketsImportJobSchema,
};

export const ticketsImportJobInternalSchema: Schema<TicketsImportJob> = s.object<TicketsImportJob>(
  ticketsImportJobProperties,
  { additionalProperties: s.json() },
);

export const ticketsImportJobSchema: Schema<TicketsImportJob> = s.lazySchema(() =>
  s.object<TicketsImportJob>(
    {
      ...ticketsImportJobProperties,
      statusUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
