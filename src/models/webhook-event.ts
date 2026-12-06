import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Trigger event names accepted by POST /api/v1/hooks and GET /api/v1/triggers/{event}/sample. */
export const WebhookEvent = {
  ContactAdded: "contact.added",
  ContactAddedToEvent: "contact.added_to_event",
  ContactUpdated: "contact.updated",
  ContactRemoved: "contact.removed",
  SponsorAdded: "sponsor.added",
  SponsorUpdated: "sponsor.updated",
  SponsorRemoved: "sponsor.removed",
  SessionAdded: "session.added",
  SessionUpdated: "session.updated",
  SessionRemoved: "session.removed",
  SpeakerConfirmed: "speaker.confirmed",
  SpeakerDeclined: "speaker.declined",
  SubmissionCreated: "submission.created",
  SubmissionStatusChanged: "submission.status_changed",
  ReviewCompleted: "review.completed",
  EventPublished: "event.published",
} as const;
export type WebhookEvent = (typeof WebhookEvent)[keyof typeof WebhookEvent] | (string & {});

export const webhookEventSchema: EnumSchema<WebhookEvent> = s.enumOf<WebhookEvent>(WebhookEvent);
