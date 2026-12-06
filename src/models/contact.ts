import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactEventRefSchema, type ContactEventRef } from "./contact-event-ref.js";

/** Emitted identically by webhook deliveries, trigger samples, and the create response. */
export type Contact = {
  id?: string;
  /** speaker | sponsor | attendee | vendor | partner | exhibitor | other. */
  type?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string | null;
  company?: string | null;
  jobTitle?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  location?: string | null;
  website?: string | null;
  /** Map of platform to URL. */
  socialLinks?: Record<string, unknown> | null;
  expertiseAreas?: string[];
  tags?: string[];
  /** Organization-defined custom fields. */
  customFields?: Record<string, unknown> | null;
  source?: string | null;
  status?: string;
  rating?: number | null;
  /** ISO-8601 UTC timestamp. */
  createdAt?: string;
  events?: ContactEventRef[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSchema: Schema<Contact> = s.object<Contact>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    email: s.optional(s.string()),
    phone: s.optionalNullable(s.string()),
    company: s.optionalNullable(s.string()),
    jobTitle: s.optionalNullable(s.string()),
    bio: s.optionalNullable(s.string()),
    avatarUrl: s.optionalNullable(s.string()),
    location: s.optionalNullable(s.string()),
    website: s.optionalNullable(s.string()),
    socialLinks: s.optionalNullable(s.record(s.string(), s.unknown())),
    expertiseAreas: s.optional(s.array(s.string())),
    tags: s.optional(s.array(s.string())),
    customFields: s.optionalNullable(s.record(s.string(), s.unknown())),
    source: s.optionalNullable(s.string()),
    status: s.optional(s.string()),
    rating: s.optionalNullable(s.float64()),
    createdAt: s.optional(s.string()),
    events: s.optional(s.array(s.lazy(() => contactEventRefSchema))),
  },
  { additionalProperties: s.json() },
);
