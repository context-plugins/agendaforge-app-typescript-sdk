import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An event a contact is a member of. */
export type ContactEventRef = {
  eventId?: string;
  eventName?: string;
  eventNumber?: number | null;
  role?: string;
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEventRefSchema: Schema<ContactEventRef> = s.object<ContactEventRef>(
  {
    eventId: s.optional(s.string()),
    eventName: s.optional(s.string()),
    eventNumber: s.optionalNullable(s.float64()),
    role: s.optional(s.string()),
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
