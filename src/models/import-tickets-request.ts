import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ticketImportRowInternalSchema,
  ticketImportRowSchema,
  type TicketImportRow,
} from "./ticket-import-row.js";

export type ImportTicketsRequest = {
  /**
   * The event to import into; must be owned by the key's organization, activated, and set up for
   * imported tickets.
   */
  eventId: string;
  tickets: TicketImportRow[];
  /**
   * A ticket that has already been checked in is cancelled or refunded only when this is true.
   * Otherwise that row fails with the checked_in code.
   *
   * @default false
   */
  confirmCheckedInCancels?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const importTicketsRequestProperties: s.Shape<ImportTicketsRequest> = {
  eventId: s.string(),
  tickets: s.array(s.lazy(() => ticketImportRowInternalSchema)),
  confirmCheckedInCancels: s.defaulted(s.boolean(), false),
};

export const importTicketsRequestInternalSchema: Schema<ImportTicketsRequest> =
  s.object<ImportTicketsRequest>(importTicketsRequestProperties, { additionalProperties: s.json() });

export const importTicketsRequestSchema: Schema<ImportTicketsRequest> = s.lazySchema(() =>
  s.object<ImportTicketsRequest>(
    {
      ...importTicketsRequestProperties,
      tickets: s.array(s.lazy(() => ticketImportRowSchema)).check(s.minLength(1), s.maxLength(1000)),
    },
    { additionalProperties: s.json() },
  ),
);
