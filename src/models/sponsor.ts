import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSummarySchema, type ContactSummary } from "./contact-summary.js";

/** Emitted identically by webhook deliveries, trigger samples, and the create response. */
export type Sponsor = {
  id?: string;
  eventId?: string;
  orgId?: string;
  name?: string;
  tierId?: string | null;
  tierName?: string | null;
  website?: string | null;
  description?: string | null;
  logoUrl?: string | null;
  logoLightUrl?: string | null;
  hasBooth?: boolean;
  assignedPortal?: string | null;
  primaryContactId?: string | null;
  primaryContact?: ContactSummary | null;
  customFields?: Record<string, unknown> | null;
  submissionId?: string | null;
  /** ISO-8601 UTC timestamp. */
  createdAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sponsorSchema: Schema<Sponsor> = s.object<Sponsor>(
  {
    id: s.optional(s.string()),
    eventId: s.optional(s.string()),
    orgId: s.optional(s.string()),
    name: s.optional(s.string()),
    tierId: s.optionalNullable(s.string()),
    tierName: s.optionalNullable(s.string()),
    website: s.optionalNullable(s.string()),
    description: s.optionalNullable(s.string()),
    logoUrl: s.optionalNullable(s.string()),
    logoLightUrl: s.optionalNullable(s.string()),
    hasBooth: s.optional(s.boolean()),
    assignedPortal: s.optionalNullable(s.string()),
    primaryContactId: s.optionalNullable(s.string()),
    primaryContact: s.optionalNullable(s.lazy(() => contactSummarySchema)),
    customFields: s.optionalNullable(s.record(s.string(), s.unknown())),
    submissionId: s.optionalNullable(s.string()),
    createdAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
