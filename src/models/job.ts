import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultSchema, type Result } from "./result.js";
import { statusSchema, type Status } from "./status.js";

export type Job = {
  jobId: string;
  /** @default "contacts_import" */
  type?: "contacts_import";
  /** Terminal states are completed and failed; keep polling until one is reached. */
  status: Status;
  /** ISO-8601 UTC timestamp. */
  createdAt: string;
  /** ISO-8601 UTC timestamp; null until the job reaches a terminal state. */
  completedAt: string | null;
  result: Result;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    jobId: s.string(),
    type: s.defaulted(s.literal("contacts_import"), "contacts_import"),
    status: statusSchema,
    createdAt: s.string(),
    completedAt: s.nullable(s.string()),
    result: resultSchema,
  },
  { additionalProperties: s.json() },
);
