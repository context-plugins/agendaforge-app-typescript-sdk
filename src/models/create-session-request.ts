import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSessionRequest = {
  /** The event the session belongs to; must be owned by the key's organization. */
  eventId: string;
  title: string;
  /** A session status id from this event. A session must be accepted before it can be scheduled. */
  statusId?: string;
  /**
   * keynote | talk | panel | workshop | lightning | break | networking | social | placeholder |
   * other. Defaults to "talk".
   */
  type?: string;
  description?: string;
  /** Minutes; falls back to the type's default duration when omitted. */
  duration?: number;
  /** ISO-8601 UTC timestamp. */
  startTime?: string;
  /** ISO-8601 UTC timestamp. */
  endTime?: string;
  maxAttendees?: number;
  isPublic?: boolean;
  tags?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSessionRequestSchema: Schema<CreateSessionRequest> = s.object<CreateSessionRequest>(
  {
    eventId: s.string(),
    title: s.string(),
    statusId: s.optional(s.string()),
    type: s.optional(s.string()),
    description: s.optional(s.string()),
    duration: s.optional(s.float64()),
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
    maxAttendees: s.optional(s.float64()),
    isPublic: s.optional(s.boolean()),
    tags: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
