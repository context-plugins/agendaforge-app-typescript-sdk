import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportJobAccepted = {
  /** Opaque job id. */
  jobId: string;
  /** @default "contacts_import" */
  type?: "contacts_import";
  /** @default "pending" */
  status?: "pending";
  /** Items accepted for processing. */
  total: number;
  /** Poll this URL (GET, same authentication) for progress. */
  statusUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const importJobAcceptedProperties: s.Shape<ImportJobAccepted> = {
  jobId: s.string(),
  type: s.defaulted(s.literal("contacts_import"), "contacts_import"),
  status: s.defaulted(s.literal("pending"), "pending"),
  total: s.int(),
  statusUrl: s.string(),
};

export const importJobAcceptedInternalSchema: Schema<ImportJobAccepted> = s.object<ImportJobAccepted>(
  importJobAcceptedProperties,
  { additionalProperties: s.json() },
);

export const importJobAcceptedSchema: Schema<ImportJobAccepted> = s.lazySchema(() =>
  s.object<ImportJobAccepted>(
    {
      ...importJobAcceptedProperties,
      statusUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
