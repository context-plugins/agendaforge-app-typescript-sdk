import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSponsorRequest = {
  /** The event the sponsor belongs to; must be owned by the key's organization. */
  eventId: string;
  name: string;
  website?: string;
  description?: string;
  hasBooth?: boolean;
  /** A sponsor tier id scoped to the same event; validated server-side. */
  tierId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSponsorRequestSchema: Schema<CreateSponsorRequest> = s.object<CreateSponsorRequest>(
  {
    eventId: s.string(),
    name: s.string(),
    website: s.optional(s.string()),
    description: s.optional(s.string()),
    hasBooth: s.optional(s.boolean()),
    tierId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
