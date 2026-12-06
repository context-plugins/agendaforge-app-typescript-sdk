import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSpeakerRefSchema, type SessionSpeakerRef } from "./session-speaker-ref.js";

/** Emitted identically by webhook deliveries, trigger samples, and the create response. */
export type Session = {
  id?: string;
  eventId?: string;
  eventName?: string;
  eventNumber?: number | null;
  orgId?: string;
  title?: string;
  description?: string | null;
  type?: string;
  status?: string;
  trackId?: string | null;
  trackName?: string | null;
  roomId?: string | null;
  roomName?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  /** Minutes. */
  duration?: number;
  maxAttendees?: number | null;
  tags?: string[];
  isPublic?: boolean;
  isTentative?: boolean;
  parentSessionId?: string | null;
  customFields?: Record<string, unknown> | null;
  source?: string | null;
  /** ISO-8601 UTC timestamp. */
  createdAt?: string;
  speakers?: SessionSpeakerRef[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSchema: Schema<Session> = s.object<Session>(
  {
    id: s.optional(s.string()),
    eventId: s.optional(s.string()),
    eventName: s.optional(s.string()),
    eventNumber: s.optionalNullable(s.float64()),
    orgId: s.optional(s.string()),
    title: s.optional(s.string()),
    description: s.optionalNullable(s.string()),
    type: s.optional(s.string()),
    status: s.optional(s.string()),
    trackId: s.optionalNullable(s.string()),
    trackName: s.optionalNullable(s.string()),
    roomId: s.optionalNullable(s.string()),
    roomName: s.optionalNullable(s.string()),
    startTime: s.optionalNullable(s.string()),
    endTime: s.optionalNullable(s.string()),
    duration: s.optional(s.float64()),
    maxAttendees: s.optionalNullable(s.float64()),
    tags: s.optional(s.array(s.string())),
    isPublic: s.optional(s.boolean()),
    isTentative: s.optional(s.boolean()),
    parentSessionId: s.optionalNullable(s.string()),
    customFields: s.optionalNullable(s.record(s.string(), s.unknown())),
    source: s.optionalNullable(s.string()),
    createdAt: s.optional(s.string()),
    speakers: s.optional(s.array(s.lazy(() => sessionSpeakerRefSchema))),
  },
  { additionalProperties: s.json() },
);
