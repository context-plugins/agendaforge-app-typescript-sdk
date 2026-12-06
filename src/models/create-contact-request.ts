import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactRequest = {
  /**
   * speaker | sponsor | attendee | vendor | partner | exhibitor | other. Defaults to "attendee".
   */
  type?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createContactRequestProperties: s.Shape<CreateContactRequest> = {
  type: s.optional(s.string()),
  firstName: s.string(),
  lastName: s.string(),
  email: s.string(),
  phone: s.optional(s.string()),
  company: s.optional(s.string()),
  jobTitle: s.optional(s.string()),
};

export const createContactRequestInternalSchema: Schema<CreateContactRequest> =
  s.object<CreateContactRequest>(createContactRequestProperties, { additionalProperties: s.json() });

export const createContactRequestSchema: Schema<CreateContactRequest> = s.lazySchema(() =>
  s.object<CreateContactRequest>(
    {
      ...createContactRequestProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
