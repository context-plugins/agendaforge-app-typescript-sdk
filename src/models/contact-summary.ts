import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactSummary = {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string | null;
  company?: string | null;
  jobTitle?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSummarySchema: Schema<ContactSummary> = s.object<ContactSummary>(
  {
    id: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    email: s.optional(s.string()),
    phone: s.optionalNullable(s.string()),
    company: s.optionalNullable(s.string()),
    jobTitle: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
