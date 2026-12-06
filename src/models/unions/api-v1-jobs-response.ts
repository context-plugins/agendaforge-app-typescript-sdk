import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { jobSchema, type Job } from "../job.js";
import {
  ticketsImportJobInternalSchema,
  ticketsImportJobSchema,
  type TicketsImportJob,
} from "../tickets-import-job.js";

export type ApiV1JobsResponse = Job | TicketsImportJob;

export const apiV1JobsResponseInternalSchema: Schema<ApiV1JobsResponse> = s.of<ApiV1JobsResponse>(
  s.union([s.lazy(() => jobSchema), s.lazy(() => ticketsImportJobInternalSchema)]),
);

export const apiV1JobsResponseSchema: Schema<ApiV1JobsResponse> = s.lazySchema(() =>
  s.of<ApiV1JobsResponse>(s.union([s.lazy(() => jobSchema), s.lazy(() => ticketsImportJobSchema)])),
);
