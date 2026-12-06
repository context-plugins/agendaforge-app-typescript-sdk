import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { answerSchema, type Answer } from "./answer.js";
import { purchasedAtSchema, type PurchasedAt } from "./unions/purchased-at.js";

/**
 * One ticket. Unknown fields are ignored. A new reference needs a name (name, or firstName and
 * lastName) and a ticketType; a reference that already exists may carry only what changed. Row
 * problems fail only that row.
 */
export type TicketImportRow = {
  /**
   * Your system's ticket or order line id. It is how a later request updates or cancels the same
   * ticket, so keep it stable.
   */
  reference: string;
  /**
   * Full name; split into first and last name. Ignored when firstName or lastName is sent. 120
   * characters at most.
   */
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
  /** Job title. */
  title?: string;
  /**
   * Ticket type name. An unknown name creates the type. At most 50 different values per request.
   */
  ticketType?: string;
  /**
   * Case-insensitive. Valid: valid, active, paid, complete, completed, confirmed, attending,
   * issued. Cancelled: cancelled, canceled, void, voided. Refunded: refunded, refund. Any other
   * word fails the row with unknown_status.
   */
  status?: string;
  table?: string;
  seat?: string;
  /**
   * Optional. The value inside the attendee's existing QR code, so it scans at the door. Must be
   * unique within the event. Stored only as a hash.
   */
  scanKey?: string;
  /** Purchase date as a date string (e.g. 2026-11-04) or a millisecond timestamp. */
  purchasedAt?: PurchasedAt;
  /** Registration answers to keep with the ticket. */
  answers?: Answer[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ticketImportRowProperties: s.Shape<TicketImportRow> = {
  reference: s.string(),
  name: s.optional(s.string()),
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  email: s.optional(s.string()),
  company: s.optional(s.string()),
  title: s.optional(s.string()),
  ticketType: s.optional(s.string()),
  status: s.optional(s.string()),
  table: s.optional(s.string()),
  seat: s.optional(s.string()),
  scanKey: s.optional(s.string()),
  purchasedAt: s.optional(s.lazy(() => purchasedAtSchema)),
  answers: s.optional(s.array(s.lazy(() => answerSchema))),
};

export const ticketImportRowInternalSchema: Schema<TicketImportRow> = s.object<TicketImportRow>(
  ticketImportRowProperties,
  { additionalProperties: s.json() },
);

export const ticketImportRowSchema: Schema<TicketImportRow> = s.lazySchema(() =>
  s.object<TicketImportRow>(
    {
      ...ticketImportRowProperties,
      reference: s.string().check(s.maxLength(128)),
      email: s.optional(s.string().check(s.maxLength(254), s.email())),
      company: s.optional(s.string().check(s.maxLength(160))),
      title: s.optional(s.string().check(s.maxLength(160))),
      ticketType: s.optional(s.string().check(s.maxLength(80))),
      table: s.optional(s.string().check(s.maxLength(40))),
      seat: s.optional(s.string().check(s.maxLength(20))),
      scanKey: s.optional(s.string().check(s.minLength(8), s.maxLength(128))),
      answers: s.optional(s.array(s.lazy(() => answerSchema)).check(s.maxLength(12))),
    },
    { additionalProperties: s.json() },
  ),
);
