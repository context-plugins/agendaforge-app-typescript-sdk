import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionSpeakerRef = {
  contactId?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
  isConfirmed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSpeakerRefSchema: Schema<SessionSpeakerRef> = s.object<SessionSpeakerRef>(
  {
    contactId: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    email: s.optional(s.string()),
    role: s.optional(s.string()),
    isConfirmed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
