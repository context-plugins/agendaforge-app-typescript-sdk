import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * completed in a 200 response; pending in a 202 response. Terminal states are completed and failed;
 * keep polling until one is reached.
 */
export const StatusTicketsImportJob = {
  Pending: "pending",
  Processing: "processing",
  Completed: "completed",
  Failed: "failed",
} as const;
export type StatusTicketsImportJob =
  | (typeof StatusTicketsImportJob)[keyof typeof StatusTicketsImportJob]
  | (string & {});

export const statusTicketsImportJobSchema: EnumSchema<StatusTicketsImportJob> =
  s.enumOf<StatusTicketsImportJob>(StatusTicketsImportJob);
